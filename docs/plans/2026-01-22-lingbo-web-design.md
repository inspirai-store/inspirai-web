# 灵波产品站设计文档

> 创建日期: 2026-01-22
> 项目: lingbo.inspirai.store

## 一、项目概述

为灵波（零界直播助手）产品创建独立的产品站点，包含营销展示、帮助文档、用户登录与会员中心功能。

### 1.1 项目定位

- **目标用户**: 直播从业者、内容创作者
- **核心功能**: 产品展示 + 帮助文档 + 会员管理
- **技术方案**: Vue 3 独立项目，接入 inspirai-user 用户系统

### 1.2 决策记录

| 决策点 | 选择 | 理由 |
|--------|------|------|
| 项目结构 | 独立仓库 | 与官网解耦，独立演进 |
| 技术栈 | Vue 3 + Vite | 需要动态用户功能，VitePress 不适合 |
| 设计风格 | Dark + Glassmorphism | 科技感，减少视觉疲劳 |

## 二、技术栈

| 组件 | 选型 |
|------|------|
| 框架 | Vue 3 + Vite |
| 样式 | Tailwind CSS |
| 状态管理 | Pinia |
| 路由 | Vue Router |
| HTTP | Axios |
| 部署 | Docker + K8s |

## 三、设计系统

### 3.1 色彩系统

```css
:root {
  /* 背景 */
  --bg-primary: #0A0E17;
  --bg-secondary: #111827;
  --bg-card: rgba(255, 255, 255, 0.05);

  /* 主色 */
  --color-primary: #3B82F6;
  --color-accent: #22D3EE;

  /* 文字 */
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;

  /* 边框 */
  --border-color: rgba(255, 255, 255, 0.1);
}
```

### 3.2 字体系统

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### 3.3 组件规范

**卡片 (Glassmorphism)**
```html
<div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6
            hover:bg-white/10 hover:border-white/20
            transition-all duration-300 cursor-pointer">
</div>
```

**按钮 Primary**
```html
<button class="bg-blue-500 hover:bg-blue-400 text-white font-medium
               px-6 py-3 rounded-xl transition-colors duration-200">
</button>
```

**按钮 Secondary**
```html
<button class="bg-white/10 hover:bg-white/20 text-white font-medium
               px-6 py-3 rounded-xl border border-white/10">
</button>
```

## 四、项目结构

```
lingbo-web/
├── public/
│   ├── logo.png
│   └── favicon.ico
├── src/
│   ├── api/                    # API 请求
│   │   ├── auth.js
│   │   ├── user.js
│   │   ├── member.js
│   │   └── request.js
│   ├── stores/                 # Pinia
│   │   ├── user.js
│   │   └── app.js
│   ├── router/
│   │   └── index.js
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── DownloadView.vue
│   │   ├── DocsView.vue
│   │   ├── LoginView.vue
│   │   └── user/
│   │       ├── DashboardView.vue
│   │       ├── SubscriptionView.vue
│   │       └── DevicesView.vue
│   ├── components/
│   │   ├── common/
│   │   ├── landing/
│   │   └── auth/
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── k8s/
│   └── deployment.yaml
├── Dockerfile
├── nginx.conf
└── package.json
```

## 五、页面设计

### 5.1 路由配置

| 路径 | 页面 | 权限 |
|------|------|------|
| `/` | 营销首页 | 公开 |
| `/download` | 下载页 | 公开 |
| `/docs/*` | 帮助文档 | 公开 |
| `/login` | 登录页 | 公开 |
| `/user` | 会员中心 | 需登录 |
| `/user/subscription` | 订阅管理 | 需登录 |
| `/user/devices` | 设备管理 | 需登录 |

### 5.2 首页结构

1. Hero Section - 标题 + CTA + 产品截图
2. Features Section - 4 功能卡片
3. Product Demo - 视频/截图展示
4. Pricing Section - 会员套餐对比
5. Testimonials - 用户评价
6. CTA Section - 引导下载
7. Footer - 链接/备案

## 六、用户系统集成

### 6.1 API 基础配置

```js
// api/request.js
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL // https://api.inspirai.store
})

// Token 注入
request.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### 6.2 登录流程

**微信扫码:**
1. GET /api/v1/auth/wechat/qrcode
2. 轮询 GET /api/v1/auth/wechat/poll
3. 首次登录需绑定手机 POST /api/v1/auth/wechat/bindphone

**手机短信:**
1. POST /api/v1/auth/sms/send
2. POST /api/v1/auth/sms/login

## 七、部署架构

### 7.1 域名规划

| 域名 | 服务 |
|------|------|
| www.inspirai.store | 官网 |
| lingbo.inspirai.store | 灵波产品站 |
| api.inspirai.store | 用户系统 API |

### 7.2 K8s 配置

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: lingbo-web
  namespace: com
spec:
  replicas: 2
  template:
    spec:
      containers:
        - name: lingbo-web
          image: yunizeni-registry-vpc.cn-shenzhen.cr.aliyuncs.com/yunizeni/lingbo-web:v1.0.0
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 100m
              memory: 128Mi
```

## 八、实施计划

### Phase 1: 项目初始化
- [ ] 创建 Vue 3 项目
- [ ] 配置 Tailwind + 设计系统
- [ ] 配置路由

### Phase 2: 公开页面
- [ ] 实现营销首页
- [ ] 实现下载页
- [ ] 实现文档页

### Phase 3: 用户功能
- [ ] 实现登录页 (微信扫码 + 短信)
- [ ] 实现会员中心
- [ ] 实现订阅管理
- [ ] 实现设备管理

### Phase 4: 部署
- [ ] 配置 Dockerfile
- [ ] 配置 K8s Deployment
- [ ] 配置 Ingress
