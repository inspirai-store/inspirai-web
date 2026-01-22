<script setup>
import { ref } from 'vue'

const products = ref([
  {
    id: 'lingbo',
    name: '灵波',
    subtitle: '零界直播助手',
    description: '专业直播工具，集投屏、弹幕、音效于一体，打造专业级直播体验。',
    features: ['智能投屏', '弹幕管理', '音效控制'],
    platform: 'Windows',
    status: 'available',
    icon: 'broadcast',
    highlight: true // Primary product
  },
  {
    id: 'qihui',
    name: '奇绘',
    subtitle: '奇幻儿童绘本',
    description: 'AI 驱动的儿童绘本创作平台，让想象力跃然纸上。',
    features: ['AI 绘图', '故事创作', '互动阅读'],
    platform: '小程序 / 网页',
    status: 'available',
    icon: 'book',
    highlight: false
  },
  {
    id: 'lingying',
    name: '灵影',
    subtitle: '智能剪辑软件',
    description: 'AI 赋能的视频剪辑工具，让创作更高效。',
    features: ['智能剪辑', 'AI 特效', '一键成片'],
    platform: 'Windows',
    status: 'coming',
    icon: 'video',
    highlight: false
  },
  {
    id: 'zeni-x',
    name: 'Zeni-X',
    subtitle: '数据管理软件',
    description: '全能数据管理解决方案，跨平台数据同步与分析。',
    features: ['数据同步', '智能分析', '多端协同'],
    platform: '多端支持',
    status: 'available',
    icon: 'data',
    highlight: false
  }
])

const downloadUrl = ref('#')
</script>

<template>
  <div class="space-y-20">
    <!-- Hero Section -->
    <section class="pt-32 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <div class="flex justify-center mb-8">
        <div class="inline-flex items-center gap-1.5 pl-1 pr-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
          <span class="w-2 h-2 rounded-full bg-primary shrink-0"></span>
          <span>创意智能软件公司</span>
        </div>
      </div>
      
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
        让创作更简单，<br class="hidden sm:block" />
        让想象<span class="text-primary">更自由</span>
      </h1>
      
      <p class="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        蜂巢灵创 (InspirAI) 以 AI 为核心驱动力，打造全场景创意工具矩阵。<br class="hidden md:inline"/>无论是直播、绘本还是视频剪辑，我们助你释放无限潜能。
      </p>
      
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#products" class="w-full sm:w-auto btn-primary text-base px-8 py-3">
          浏览产品
        </a>
        <a href="#about" class="w-full sm:w-auto px-8 py-3 rounded-md font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          了解更多
        </a>
      </div>
    </section>

    <!-- Products Grid -->
    <section id="products" class="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">产品矩阵</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            覆盖创意生产全场景的智能解决方案
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            v-for="(product, index) in products" 
            :key="index"
            class="card group relative flex flex-col h-full"
          >
            <!-- Making the whole card clickable via router-link logic or wrapping content -->
            
            <div class="flex items-start justify-between mb-6">
              <div class="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <!-- Icons -->
                <svg v-if="product.icon === 'broadcast'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"></path></svg>
                <svg v-else-if="product.icon === 'book'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                <svg v-else-if="product.icon === 'video'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                <svg v-else-if="product.icon === 'data'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
              </div>
              <span v-if="product.status === 'coming'" class="text-xs font-semibold px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">即将推出</span>
            </div>

            <div class="mb-4">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">{{ product.name }}</h3>
              <p class="text-sm text-primary font-medium">{{ product.subtitle }}</p>
            </div>

            <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
              {{ product.description }}
            </p>

            <div class="space-y-4">
              <div class="flex flex-wrap gap-2">
                <span v-for="feature in product.features" :key="feature" class="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                  {{ feature }}
                </span>
              </div>
              <div class="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                 <span class="text-xs text-gray-500">{{ product.platform }}</span>
                 <router-link :to="{ name: 'product', params: { id: product.id } }" class="text-sm font-medium text-primary cursor-pointer group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    了解详情 
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                 </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Detailed Feature (LingBo) -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-100 dark:border-gray-800">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="text-primary font-semibold text-sm tracking-wider uppercase mb-2 block">旗舰产品</span>
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">灵波 · 零界直播助手</h2>
          <p class="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
            专为直播从业者打造的智能工具平台。告别繁琐的设备调试，我们集成了智能投屏、弹幕聚合管理与专业音效控制，助你轻松掌控全场。
          </p>
          
          <ul class="space-y-4 mb-8">
            <li class="flex items-start gap-3">
              <div class="mt-1 w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary shrink-0">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <h4 class="font-bold text-gray-900 dark:text-white text-sm">智能投屏</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">低延迟、高画质，支持多设备一键连接。</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <div class="mt-1 w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary shrink-0">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <h4 class="font-bold text-gray-900 dark:text-white text-sm">弹幕管理</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">智能过滤垃圾信息，重要弹幕高亮显示。</p>
              </div>
            </li>
          </ul>

          <router-link :to="{ name: 'product', params: { id: 'lingbo' } }" class="btn-primary inline-flex items-center gap-2">
            查看详情 & 下载
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          </router-link>
        </div>
        
        <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 aspect-video flex items-center justify-center border border-gray-200 dark:border-gray-700">
          <div class="text-center text-gray-400 dark:text-gray-500">
            <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            <span class="text-sm">软件界面预览占位符</span>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/30">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">关于蜂巢灵创</h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
          蜂巢灵创是一家专注于创意智能软件研发的科技公司。我们致力于将前沿的人工智能技术转化为简单易用的生产力工具。
          <br/><br/>
          从直播间到画室，从剪辑台到数据中心，我们的使命是消除技术壁垒，让每一位创作者都能专注于创意本身。
        </p>
      </div>
    </section>
  </div>
</template>
