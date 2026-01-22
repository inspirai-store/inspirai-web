<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Mock Database of Products
const productsDB = {
  'lingbo': {
    name: '灵波',
    subtitle: '零界直播助手',
    icon: 'broadcast',
    version: 'v2.1.0',
    updated: '2026-01-15',
    description: '灵波是一款专为直播从业者打造的智能工具平台，集成了智能投屏、弹幕聚合管理与专业音效控制。通过 AI 增强技术，它可以自动识别直播间精彩瞬间并生成切片，同时提供实时的弹幕情感分析，帮助主播更好地掌控直播间氛围。',
    features: [
      { title: '智能投屏', desc: '支持 WiFi/USB 有线连接，4K 60fps 超低延迟投屏，手机画面实时同步到电脑 OBS。' },
      { title: '弹幕聚合', desc: '统一管理多平台（抖音、B站、快手）弹幕，支持关键词过滤、VIP 高亮显示。' },
      { title: '氛围音效', desc: '内置 1000+ 直播专用音效，支持 StreamDeck 快捷键触发，自定义音效上传。' },
      { title: 'AI 场控', desc: '自动欢迎进入直播间的观众，智能回复常见问题，全天候守护直播间秩序。' }
    ],
    reviews: [
      { user: '科技小黑', rating: 5, comment: '投屏延迟几乎感觉不到，打王者荣耀直播非常顺畅，强烈推荐！' },
      { user: '喵喵酱', rating: 4, comment: '界面很清爽，音效库也很丰富，希望后续能支持更多平台。' },
      { user: '老张说数码', rating: 5, comment: '对于不管是新手还是老手主播，这都是一款能够极大提升效率的神器。' }
    ],
    download: {
      win: '#',
      mac: null,
      android: null
    }
  },
  'qihui': {
    name: '奇绘',
    subtitle: '奇幻儿童绘本',
    icon: 'book',
    version: 'v1.0.5',
    updated: '2025-12-20',
    description: '奇绘是一个 AI 驱动的儿童绘本创作平台，旨在让每一个孩子和家长都能成为故事的创作者。只需输入简单的故事情节，AI 就能自动生成精美的插图和配音，生成独一无二的有声绘本。',
    features: [
      { title: 'AI 绘图', desc: '基于先进的扩散模型，生成风格统一、色彩鲜艳的儿童插画。' },
      { title: '故事续写', desc: '卡壳了？AI 帮你构思接下来的剧情发展，激发孩子的想象力。' },
      { title: '亲子共读', desc: '支持录制父母的声音作为旁白，让陪伴随时随地。' }
    ],
    reviews: [
      { user: '豆豆妈', rating: 5, comment: '孩子特别喜欢，每天都要自己编故事，画出来的画也很可爱。' },
      { user: '幼儿园李老师', rating: 5, comment: '非常有创意的应用，我们在课堂上用来引导孩子们进行创作，效果很好。' }
    ],
    download: {
      web: 'https://qihui.inspirai.com',
      ios: '#'
    }
  },
  'lingying': {
    name: '灵影',
    subtitle: '智能剪辑软件',
    icon: 'video',
    status: 'coming',
    description: '即将推出的 AI 视频剪辑神器。它能够理解视频内容，自动进行粗剪、配乐和字幕生成，让视频创作像写文档一样简单。',
    features: [
      { title: '语义剪辑', desc: '通过编辑文字脚本来剪辑视频，删除文字即可删除对应片段。' },
      { title: '智能配乐', desc: '根据视频情绪自动匹配背景音乐，卡点精准。' }
    ],
    reviews: [],
    download: {}
  },
  'zeni-x': {
    name: 'Zeni-X',
    subtitle: '数据管理软件',
    icon: 'data',
    version: 'v3.0.1',
    updated: '2026-01-10',
    description: 'Zeni-X 是企业级的数据同步与分析工具，支持跨越 Windows, macOS, Linux 以及云端存储的数据实时同步。',
    features: [
      { title: '极速同步', desc: '局域网内点对点传输，速度仅受硬件限制。' },
      { title: '端到端加密', desc: '采用 AES-256 加密技术，确保数据在传输和存储过程中的绝对安全。' }
    ],
    reviews: [
      { user: 'IT Admin', rating: 5, comment: '部署简单，稳定性极高，拯救了我们的跨部门文件协作。' }
    ],
    download: {
      win: '#',
      mac: '#',
      linux: '#'
    }
  }
}

const product = computed(() => productsDB[route.params.id])

const goBack = () => {
  window.history.length > 1 ? window.history.back() : window.location.href = '/'
}
</script>

<template>
  <div class="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
    <div v-if="product">
      <!-- Breadcrumb / Back -->
      <button @click="goBack" class="mb-8 flex items-center text-gray-500 hover:text-primary transition-colors">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
        返回首页
      </button>

      <!-- Header -->
      <div class="flex flex-col md:flex-row gap-8 items-start mb-12">
        <div class="w-24 h-24 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-primary shrink-0 shadow-sm">
          <svg v-if="product.icon === 'broadcast'" class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"></path></svg>
          <svg v-else-if="product.icon === 'book'" class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          <svg v-else-if="product.icon === 'video'" class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
          <svg v-else-if="product.icon === 'data'" class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
        </div>
        
        <div class="flex-1">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">{{ product.name }}</h1>
              <p class="text-xl text-primary font-medium">{{ product.subtitle }}</p>
            </div>
            
            <div class="flex gap-3">
               <!-- Download Buttons -->
               <a v-if="product.download?.win" :href="product.download.win" class="btn-primary flex items-center gap-2">
                 <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0V3.449zm10.949-1.551L24 0v11.551H10.949V1.898zm-10.949 10.95H9.75V21.9L0 20.55V12.848zm10.949 0H24V24l-13.051-1.898V12.848z"/></svg>
                 Windows
               </a>
               <a v-if="product.download?.web" :href="product.download.web" class="btn-primary flex items-center gap-2">
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                 在线使用
               </a>
               <button v-if="product.status === 'coming'" disabled class="px-6 py-2 rounded-md font-medium bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed">
                 敬请期待
               </button>
            </div>
          </div>

          <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6" v-if="product.version">
            <span class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">{{ product.version }}</span>
            <span>更新于 {{ product.updated }}</span>
          </div>

          <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {{ product.description }}
          </p>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid lg:grid-cols-3 gap-12">
        <!-- Left Column: Features -->
        <div class="lg:col-span-2 space-y-12">
          <section>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              功能亮点
            </h3>
            <div class="grid sm:grid-cols-2 gap-6">
              <div v-for="(feature, idx) in product.features" :key="idx" class="card">
                <h4 class="font-bold text-gray-900 dark:text-white mb-2">{{ feature.title }}</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ feature.desc }}</p>
              </div>
            </div>
          </section>

          <section v-if="product.reviews && product.reviews.length > 0">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
              用户评价
            </h3>
            <div class="space-y-4">
              <div v-for="(review, idx) in product.reviews" :key="idx" class="border-b border-gray-100 dark:border-gray-800 pb-4 last:border-0">
                <div class="flex items-center justify-between mb-2">
                  <span class="font-medium text-gray-900 dark:text-white">{{ review.user }}</span>
                  <div class="flex text-yellow-400">
                    <svg v-for="n in 5" :key="n" class="w-4 h-4" :class="{'text-gray-300 dark:text-gray-600': n > review.rating}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  </div>
                </div>
                <p class="text-gray-600 dark:text-gray-400 text-sm">"{{ review.comment }}"</p>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column: Gallery / Info -->
        <div class="space-y-6">
          <div class="bg-gray-100 dark:bg-gray-800 rounded-lg aspect-[4/3] flex items-center justify-center text-gray-400 border border-gray-200 dark:border-gray-700">
            <span>预览图 1</span>
          </div>
           <div class="bg-gray-100 dark:bg-gray-800 rounded-lg aspect-[4/3] flex items-center justify-center text-gray-400 border border-gray-200 dark:border-gray-700">
            <span>预览图 2</span>
          </div>
        </div>
      </div>

    </div>
    
    <!-- Not Found State -->
    <div v-else class="min-h-[50vh] flex flex-col items-center justify-center text-center">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">未找到产品</h2>
      <router-link to="/" class="text-primary hover:underline">返回首页</router-link>
    </div>
  </div>
</template>
