# inspirai-web 产品页面接入 Release API 设计

> 将产品详情页的版本和下载数据从 OSS 静态 JSON 迁移到 Release API + latest.json

## 现状分析

### 当前架构

```
useProducts.js
  ├── 正常模式: fetch(`assets.inspirai.store/static/{slug}.json`) × 4 并发
  ├── 预览模式: fetch(`asset-api.inspirai.store/api/public/preview?token=...`)
  └── 降级方案: hardcoded defaultProducts
```

**ProductView.vue** 展示逻辑：

```javascript
// 获取最新版本
function getLatestVersion(product) {
  return product.versions.find(v => v.is_latest) || product.versions[0]
}
// 获取下载链接（优先 installers，再看 latest version downloads）
function getDownloads(product) {
  if (product.installers) return product.installers
  return getLatestVersion(product)?.downloads || {}
}
```

### 当前问题

| 问题 | 现状 |
|------|------|
| 静态 JSON 手动维护 | `static/{slug}.json` 需要手动上传到 OSS |
| 版本数据与 admin 脱节 | admin 发布版本后，静态 JSON 不会自动更新 |
| 下载链接不准确 | `product.installers` 字段已废弃，`versions[].downloads` 可能过时 |
| 数据格式不统一 | 静态 JSON 中 versions/downloads 结构与 admin API 输出不一致 |

### 已有基础

- `useProducts.js` 已有完整的加载+降级机制
- `ProductView.vue` 已有 `getDownloads()` + `getLatestVersion()` 抽象
- admin 发布版本时自动生成 `latest.json` 到 OSS
- admin 产品信息变更时已上传 `static/{slug}.json` 到 OSS

---

## 数据源说明

### 1. 产品基础数据（已有）

admin 在产品信息变更时上传到 OSS：

```
https://assets.inspirai.store/static/lingbo.json
```

包含：name, slug, subtitle, description, features, screenshots, icon, banner 等。

### 2. 版本 + 下载数据（新增）

admin 在发布版本时生成 `latest.json`：

```
https://assets.inspirai.store/releases/{slug}/{platform}/{arch}/latest.json
```

```json
{
  "version": "0.4.2",
  "release_notes": "修复投屏延迟问题",
  "published_at": "2026-02-06T10:00:00Z",
  "is_required": false,
  "download_url": "https://assets.inspirai.store/releases/lingbo/windows/x64/lingbo-0.4.2-setup.exe",
  "file_size": 85000000,
  "file_hash": "sha256:abc123..."
}
```

### 3. Public API（备选）

```
GET https://api.inspirai.store/asset/api/v1/public/products/{slug}
GET https://api.inspirai.store/asset/api/v1/public/products/{slug}/latest?platform=windows&arch=x64
```

---

## 改造方案

### 策略：产品基础信息不变 + 版本/下载从 latest.json 获取

保持现有 `useProducts.js` 的产品列表加载不变，在 `ProductView.vue` 中额外请求各平台 latest.json 获取真实下载链接。

### 1. 新建 composable: `src/composables/useProductReleases.js`

```javascript
import { ref } from 'vue'

const OSS_BASE = import.meta.env.DEV ? '/oss-assets' : 'https://assets.inspirai.store'

// 平台配置
const PLATFORM_CONFIGS = [
  { platform: 'windows', arch: 'x64', label: 'Windows', icon: 'windows' },
  { platform: 'macos', arch: 'arm64', label: 'macOS', icon: 'apple' },
  { platform: 'linux', arch: 'x64', label: 'Linux', icon: 'linux' },
]

export function useProductReleases(slug) {
  const releases = ref([])  // 各平台最新版本
  const loading = ref(false)

  async function fetchReleases() {
    loading.value = true
    const results = await Promise.allSettled(
      PLATFORM_CONFIGS.map(cfg =>
        fetch(`${OSS_BASE}/releases/${slug}/${cfg.platform}/${cfg.arch}/latest.json`)
          .then(r => r.ok ? r.json() : null)
          .then(data => data ? { ...cfg, ...data } : null)
      )
    )
    releases.value = results
      .filter(r => r.status === 'fulfilled' && r.value)
      .map(r => r.value)
    loading.value = false
  }

  return { releases, loading, fetchReleases }
}
```

### 2. 改造 `src/views/ProductView.vue`

主要变更点：

**a) 引入 release 数据**

```javascript
import { useProductReleases } from '@/composables/useProductReleases'

const route = useRoute()
const { releases, loading: releasesLoading, fetchReleases } = useProductReleases(route.params.id)

onMounted(async () => {
  product.value = await fetchProductDetail(route.params.id)
  loading.value = false
  // 加载版本数据
  fetchReleases()
})
```

**b) 替换 `getDownloads()` 和 `getLatestVersion()`**

```javascript
// 从 releases 获取下载链接 map（兼容现有模板 getDownloads().windows 写法）
function getDownloads(product) {
  if (releases.value.length > 0) {
    const map = {}
    for (const r of releases.value) {
      map[r.platform] = r.download_url
    }
    return map
  }
  // 降级：使用静态 JSON 中的数据
  if (product.installers && Object.keys(product.installers).length > 0) {
    return product.installers
  }
  const latest = getLatestVersion(product)
  return latest?.downloads || {}
}

// 从 releases 获取最新版本信息
function getLatestVersion(product) {
  if (releases.value.length > 0) {
    // 取第一个平台的版本信息（所有平台同一 release）
    const r = releases.value[0]
    return {
      version: r.version,
      release_notes: r.release_notes,
      release_date: r.published_at ? new Date(r.published_at).toLocaleDateString('zh-CN') : null,
      is_latest: true,
    }
  }
  if (!product.versions || product.versions.length === 0) return null
  return product.versions.find(v => v.is_latest) || product.versions[0]
}
```

**c) 模板基本不变**

现有模板已经通过 `getDownloads(product).windows` 等获取下载链接，改造后的 `getDownloads()` 返回相同结构的 map，模板无需修改。

### 3. static/{slug}.json 数据清理

admin 生成的 `static/{slug}.json` 中仍保留产品基础信息（name, description, features 等），但 `installers` 和 `versions` 字段将逐步废弃，由 latest.json 替代。

过渡期间保持两者并存，前端优先使用 latest.json 数据。

---

## CI/CD（inspirai-web 自身）

### 现有流程

手动构建 + 推送镜像 + 更新 K8s：

```bash
docker build --platform linux/amd64 \
  -t yunizeni-registry.cn-shenzhen.cr.aliyuncs.com/yunizeni/inspirai-web:v1.0.5 .
docker push yunizeni-registry.cn-shenzhen.cr.aliyuncs.com/yunizeni/inspirai-web:v1.0.5

kubectl set image deployment/inspirai-web \
  inspirai-web=yunizeni-registry-vpc.cn-shenzhen.cr.aliyuncs.com/yunizeni/inspirai-web:v1.0.5 \
  -n inspirai
```

### 自动化方案（GitHub Actions）

```yaml
name: Deploy inspirai-web

on:
  push:
    tags: ['v*']

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Login to ACR
        run: docker login -u ${{ secrets.ACR_USERNAME }} -p ${{ secrets.ACR_PASSWORD }}
              yunizeni-registry.cn-shenzhen.cr.aliyuncs.com

      - name: Build & Push
        run: |
          TAG=${GITHUB_REF_NAME}
          IMAGE=yunizeni-registry.cn-shenzhen.cr.aliyuncs.com/yunizeni/inspirai-web:${TAG}
          docker build --platform linux/amd64 -t ${IMAGE} .
          docker push ${IMAGE}

      - name: Deploy to K8s
        uses: steebchen/kubectl@v2.0.0
        with:
          config: ${{ secrets.KUBE_CONFIG }}
          command: set image deployment/inspirai-web
            inspirai-web=yunizeni-registry-vpc.cn-shenzhen.cr.aliyuncs.com/yunizeni/inspirai-web:${GITHUB_REF_NAME}
            -n inspirai
```

---

## 实施步骤

| 步骤 | 内容 | 工作量 |
|------|------|--------|
| 1 | 新建 `useProductReleases.js` composable | 小 |
| 2 | 改造 `ProductView.vue` 接入 release 数据 | 小 |
| 3 | Vite dev proxy 添加 `/oss-assets/releases` 路径（如需要） | 极小 |
| 4 | 本地验证（确保 admin 已发布产品 release） | 小 |
| 5 | 构建镜像 + 部署 | 小 |

**前置条件**：在 inspirai-admin 中为各产品创建并发布 release，使 latest.json 生成到 OSS。

---

## 文件变更清单

| 文件 | 操作 |
|------|------|
| `src/composables/useProductReleases.js` | 新建 |
| `src/views/ProductView.vue` | 修改（接入 release 数据） |
| `vite.config.js` | 可能修改（dev proxy） |

---

## 数据流对比

### Before

```
admin 手动上传 static/{slug}.json → OSS
                                     ↓
inspirai-web  ←  fetch static JSON  ←┘
  └→ product.installers / versions[].downloads → 下载按钮
```

### After

```
admin 发布 release → 自动生成 latest.json → OSS
                                             ↓
inspirai-web  ←  fetch latest.json  ←────────┘
  └→ releases[].download_url → 下载按钮（实时、准确）

admin 更新产品信息 → 自动生成 static/{slug}.json → OSS
                                                    ↓
inspirai-web  ←  fetch static JSON  ←───────────────┘
  └→ name, description, features, screenshots → 产品展示（不变）
```
