# 官网 OSS 素材集成设计

> 日期：2026-01-24
> 项目：inspirai-com
> 数据源：inspirai-asset OSS (assets.inspirai.store)

## 1. 概述

将官网的产品数据和素材资源从旧的 OSS 地址迁移到 inspirai-asset 提供的标准 CDN 地址，通过静态 JSON 文件获取产品信息，素材 URL 直接从 JSON 字段中获取。

## 2. 数据流设计

```
前端硬编码 slug 列表
    │
    ▼  并发 fetch
assets.inspirai.store/static/{slug}.json  ×4
    │
    ▼  JSON 包含完整素材 URL
直接渲染 <img :src="product.icon">
         <a :href="product.installers.windows">
```

### 加载策略

- **正常模式**：并发请求所有产品的静态 JSON，`Promise.allSettled` 容错
- **预览模式**：URL 带 `?preview=true&token=xxx` 时走 API 实时查询
- **降级方案**：OSS 请求全部失败时使用前端 defaultProducts

## 3. OSS 路径规范

| 用途 | 路径模式 | 示例 |
|------|---------|------|
| 产品详情 JSON | `/static/{slug}.json` | `/static/lingbo.json` |
| 产品图标 | `/assets/{slug}/common/icon-{size}.png` | `/assets/lingbo/common/icon-256.png` |
| 版本截图 | `/assets/{slug}/{version}/{filename}` | `/assets/lingbo/1.0.0/screenshot-01.png` |
| 安装包 | `/releases/{slug}/{version}/{filename}` | `/releases/lingbo/1.0.0/LingBo-Setup-1.0.0.exe` |

基础域名：`https://assets.inspirai.store`

## 4. 静态 JSON 数据结构（预期）

`/static/{slug}.json` 返回格式：

```json
{
  "id": 1,
  "slug": "lingbo",
  "name": "灵波",
  "subtitle": "零界直播助手",
  "description": "...",
  "icon": "https://assets.inspirai.store/assets/lingbo/common/icon-256.png",
  "icons": {
    "64": "https://assets.inspirai.store/assets/lingbo/common/icon-64.png",
    "128": "https://assets.inspirai.store/assets/lingbo/common/icon-128.png",
    "256": "https://assets.inspirai.store/assets/lingbo/common/icon-256.png"
  },
  "banner": "https://assets.inspirai.store/assets/lingbo/common/banner.png",
  "screenshots": [
    "https://assets.inspirai.store/assets/lingbo/1.0.0/screenshot-01.png",
    "https://assets.inspirai.store/assets/lingbo/1.0.0/screenshot-02.png"
  ],
  "installers": {
    "windows": "https://assets.inspirai.store/releases/lingbo/1.0.0/LingBo-Setup-1.0.0.exe"
  },
  "features": ["智能投屏", "弹幕管理", "音效控制"],
  "platforms": ["Windows"],
  "status": "published",
  "versions": [
    {
      "version": "1.0.0",
      "release_notes": "首个正式版本",
      "release_date": "2026-01-20",
      "is_latest": true,
      "downloads": {
        "windows": "https://assets.inspirai.store/releases/lingbo/1.0.0/LingBo-Setup-1.0.0.exe"
      }
    }
  ]
}
```

## 5. 代码改造

### 5.1 useProducts.js

**改动内容：**

```javascript
// 旧
const OSS_BASE = 'https://inspirai.oss-cn-shenzhen.aliyuncs.com'
const API_BASE = 'https://asset-api.inspirai.store'

// 新
const ASSETS_BASE = 'https://assets.inspirai.store'
const API_BASE = 'https://asset-api.inspirai.store'  // 预览模式保留
const PRODUCT_SLUGS = ['lingbo', 'qihui', 'lingying', 'zeni-x']
```

**loadProducts() 改造：**

```javascript
async function loadProducts() {
  if (loaded.value || loading.value) return
  loading.value = true
  error.value = null

  try {
    const params = new URLSearchParams(window.location.search)
    const previewToken = params.get('token')
    const isPreview = params.get('preview') === 'true'

    if (isPreview && previewToken) {
      // 预览模式保持不变
      const res = await fetch(`${API_BASE}/api/public/preview?token=${previewToken}`)
      if (!res.ok) throw new Error('预览数据加载失败')
      const data = await res.json()
      products.value = data.products || data || []
    } else {
      // 正常模式：并发请求各产品静态 JSON
      const results = await Promise.allSettled(
        PRODUCT_SLUGS.map(slug =>
          fetch(`${ASSETS_BASE}/static/${slug}.json`).then(r => {
            if (!r.ok) throw new Error(`${slug} not found`)
            return r.json()
          })
        )
      )
      const loaded_products = results
        .filter(r => r.status === 'fulfilled')
        .map(r => r.value)

      if (loaded_products.length > 0) {
        products.value = loaded_products
      }
      // 无成功结果时保持 defaultProducts
    }
    loaded.value = true
  } catch (e) {
    error.value = e.message
    console.error('加载产品数据失败，使用默认数据:', e)
  } finally {
    loading.value = false
  }
}
```

**fetchProductDetail() 改造：**

```javascript
export async function fetchProductDetail(slug) {
  const params = new URLSearchParams(window.location.search)
  const previewToken = params.get('token')
  const isPreview = params.get('preview') === 'true'

  try {
    if (isPreview && previewToken) {
      const res = await fetch(`${API_BASE}/api/public/preview?token=${previewToken}&slug=${slug}`)
      if (!res.ok) throw new Error('预览数据加载失败')
      return await res.json()
    } else {
      const res = await fetch(`${ASSETS_BASE}/static/${slug}.json`)
      if (res.ok) {
        return await res.json()
      }
      return defaultProducts.find(p => p.slug === slug) || null
    }
  } catch (e) {
    console.error(`加载产品 ${slug} 详情失败:`, e)
    return defaultProducts.find(p => p.slug === slug) || null
  }
}
```

### 5.2 HomeView.vue

- 产品卡片图标：`<img :src="product.icon">` 直接使用 JSON 返回的完整 URL
- 移除本地 icon 名称到图片的映射逻辑

### 5.3 ProductView.vue

- 移除嵌入式产品数据库（当前 4 款产品数据硬编码在组件内）
- 改为调用 `fetchProductDetail(slug)` 获取数据
- 截图展示：遍历 `product.screenshots` 数组
- 下载按钮：使用 `product.installers` 对象
- 功能列表：使用 `product.features` 数组
- 版本信息：使用 `product.versions` 数组

## 6. 预览模式

保持现有预览模式逻辑：
- URL: `https://www.inspirai.store/product/lingbo?preview=true&token=xxx`
- 走 API: `asset-api.inspirai.store/api/public/preview`
- 用途：后台编辑产品信息后实时预览效果

## 7. 注意事项

- OSS Bucket 为公开读，所有静态资源无需认证
- 静态 JSON 由后台发布产品时自动 regenerate（调用 `/api/admin/regenerate-json`）
- CDN 缓存策略需确认，产品更新后 JSON 是否会立即刷新
- `defaultProducts` 作为最终降级方案保留
