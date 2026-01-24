import { ref, computed } from 'vue'

// OSS CDN 静态资源地址（开发环境通过 Vite proxy 绕过 CORS）
const ASSETS_BASE = import.meta.env.DEV ? '/oss-assets' : 'https://assets.inspirai.store'
// API 地址（用于预览模式）
const API_BASE = 'https://asset-api.inspirai.store'
// 产品 slug 列表
const PRODUCT_SLUGS = ['lingbo', 'qihui', 'lingying', 'zeni-x']

// 默认产品数据（作为降级方案）
const defaultProducts = [
  {
    id: 'lingbo',
    slug: 'lingbo',
    name: '灵波',
    subtitle: '零界直播助手',
    description: '专业直播工具，集投屏、弹幕、音效于一体，打造专业级直播体验。',
    features: ['智能投屏', '弹幕管理', '音效控制'],
    platforms: ['Windows'],
    status: 'published',
    icon: null,
    highlight: true
  },
  {
    id: 'qihui',
    slug: 'qihui',
    name: '奇绘',
    subtitle: '奇幻儿童绘本',
    description: 'AI 驱动的儿童绘本创作平台，让想象力跃然纸上。',
    features: ['AI 绘图', '故事创作', '互动阅读'],
    platforms: ['小程序', '网页'],
    status: 'published',
    icon: null,
    highlight: false
  },
  {
    id: 'lingying',
    slug: 'lingying',
    name: '灵影',
    subtitle: '智能剪辑软件',
    description: 'AI 赋能的视频剪辑工具，让创作更高效。',
    features: ['智能剪辑', 'AI 特效', '一键成片'],
    platforms: ['Windows'],
    status: 'coming',
    icon: null,
    highlight: false
  },
  {
    id: 'zeni-x',
    slug: 'zeni-x',
    name: 'Zeni-X',
    subtitle: '数据管理软件',
    description: '全能数据管理解决方案，跨平台数据同步与分析。',
    features: ['数据同步', '智能分析', '多端协同'],
    platforms: ['Windows', 'macOS', 'Linux'],
    status: 'published',
    icon: null,
    highlight: false
  }
]

// 全局产品数据缓存
const products = ref([...defaultProducts])
const loading = ref(false)
const error = ref(null)
const loaded = ref(false)

/**
 * 产品数据管理 Composable
 * 正常模式：并发请求 OSS 静态 JSON（assets.inspirai.store/static/{slug}.json）
 * 预览模式：从 API 实时获取草稿数据
 * 降级方案：使用本地默认数据
 */
export function useProducts() {
  /**
   * 加载产品列表
   */
  async function loadProducts() {
    if (loaded.value || loading.value) return

    loading.value = true
    error.value = null

    try {
      const params = new URLSearchParams(window.location.search)
      const previewToken = params.get('token')
      const isPreview = params.get('preview') === 'true'

      if (isPreview && previewToken) {
        // 预览模式：从 API 获取草稿数据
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
        const loadedProducts = results
          .filter(r => r.status === 'fulfilled')
          .map(r => r.value)

        if (loadedProducts.length > 0) {
          products.value = loadedProducts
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

  /**
   * 根据 slug 或 id 获取单个产品
   */
  function getProduct(idOrSlug) {
    return computed(() =>
      products.value.find(p => p.slug === idOrSlug || p.id === idOrSlug)
    )
  }

  /**
   * 获取已发布的产品列表
   */
  const publishedProducts = computed(() =>
    products.value.filter(p => p.status === 'published' || p.status === 'available')
  )

  /**
   * 判断是否为预览模式
   */
  const isPreviewMode = computed(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('preview') === 'true' && params.get('token')
  })

  return {
    products,
    loading,
    error,
    loaded,
    loadProducts,
    getProduct,
    publishedProducts,
    isPreviewMode
  }
}

/**
 * 获取产品详情的静态数据
 */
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
