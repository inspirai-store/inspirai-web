<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchProductDetail } from '@/composables/useProducts'

const route = useRoute()
const product = ref(null)
const loading = ref(true)

onMounted(async () => {
  product.value = await fetchProductDetail(route.params.id)
  loading.value = false
})

const goBack = () => {
  window.history.length > 1 ? window.history.back() : window.location.href = '/'
}

/**
 * 获取最新版本信息
 */
function getLatestVersion(product) {
  if (!product.versions || product.versions.length === 0) return null
  return product.versions.find(v => v.is_latest) || product.versions[0]
}

/**
 * 获取下载链接（优先 installers，再看 latest version downloads）
 */
function getDownloads(product) {
  if (product.installers && Object.keys(product.installers).length > 0) {
    return product.installers
  }
  const latest = getLatestVersion(product)
  return latest?.downloads || {}
}
</script>

<template>
  <div class="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
    <!-- Loading State -->
    <div v-if="loading" class="min-h-[50vh] flex items-center justify-center">
      <div class="text-gray-400 dark:text-gray-500">加载中...</div>
    </div>

    <div v-else-if="product">
      <!-- Breadcrumb / Back -->
      <button @click="goBack" class="mb-8 flex items-center text-gray-500 hover:text-primary transition-colors">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
        返回首页
      </button>

      <!-- Header -->
      <div class="flex flex-col md:flex-row gap-8 items-start mb-12">
        <div class="w-24 h-24 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
          <img v-if="product.icon" :src="product.icon" :alt="product.name" class="w-20 h-20 object-contain" />
          <svg v-else class="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
        </div>

        <div class="flex-1">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">{{ product.name }}</h1>
              <p class="text-xl text-primary font-medium">{{ product.subtitle }}</p>
            </div>

            <div class="flex gap-3">
              <!-- Download Buttons -->
              <template v-if="Object.keys(getDownloads(product)).length > 0">
                <a v-if="getDownloads(product).windows" :href="getDownloads(product).windows" class="btn-primary flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0V3.449zm10.949-1.551L24 0v11.551H10.949V1.898zm-10.949 10.95H9.75V21.9L0 20.55V12.848zm10.949 0H24V24l-13.051-1.898V12.848z"/></svg>
                  Windows
                </a>
                <a v-if="getDownloads(product).macos" :href="getDownloads(product).macos" class="btn-primary flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  macOS
                </a>
                <a v-if="getDownloads(product).linux" :href="getDownloads(product).linux" class="btn-primary flex items-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.368 1.884 1.43.39.03.77-.097 1.063-.296.295-.2.523-.47.696-.856.162-.401.272-.852.281-1.33.01-.468-.07-.972-.24-1.45-.36-.04-.71-.08-1.056-.12-.082-.01-.166-.023-.249-.04-.65-.12-1.257-.4-1.725-.87a.344.344 0 00-.245-.1c-.192-.011-.36.088-.377.262-.017.174.135.357.306.37.247.037.473.12.676.256.335.253.593.6.75.997.17.45.253.93.244 1.37-.01.44-.099.843-.232 1.157-.131.307-.292.532-.478.674-.194.149-.405.217-.632.196-.51-.04-1.025-.48-1.298-1.073a2.3 2.3 0 01-.098-.255l-.003-.006c-.036-.128-.065-.27-.077-.417a1.375 1.375 0 01.1-.628c.05-.126.12-.24.203-.334a.927.927 0 01.222-.173.384.384 0 00.177-.456.38.38 0 00-.442-.222 1.39 1.39 0 00-.46.299c-.36.377-.551.877-.603 1.432-.007.064-.009.128-.009.197.001.097.008.193.023.29.012.08.03.16.054.24-1.014.04-1.853-.27-2.604-.334-1.093-.078-1.922.37-2.56.377a4.8 4.8 0 01-.044-.86 5.75 5.75 0 01.064-.736c.029-.163.074-.327.125-.462-.08-.065-.18-.106-.282-.104-.143.002-.265.096-.344.214-.2.297-.338.67-.404 1.06a6.1 6.1 0 00-.064.798c.003.328.038.656.112.955-.705-.158-1.474-.38-2.06-.534-.39-.11-.714-.233-.885-.37-.171-.138-.208-.265-.088-.69.155-.57.03-1.098-.052-1.493a3.5 3.5 0 01-.048-.472c-.003-.122.012-.234.046-.323.034-.088.087-.13.207-.196.324-.174.665-.287.978-.435.325-.148.62-.34.773-.67.071-.155.101-.363.069-.525a.903.903 0 00-.282-.474 1.694 1.694 0 00-.507-.331.384.384 0 00-.483.177.384.384 0 00.16.497c.113.063.2.143.259.244.052.098.06.193.025.286-.065.147-.258.267-.537.397-.275.13-.633.248-.946.415-.157.084-.318.186-.44.343a1.054 1.054 0 00-.193.578c-.005.147.015.293.042.427a4 4 0 00.064.554c.077.385.168.8.04 1.265-.177.646-.07 1.135.153 1.481.224.346.593.516.985.64.752.232 1.672.144 2.443.36.585.164 1.113.41 1.55.708a.375.375 0 00.516-.121.375.375 0 00-.127-.513c-.489-.326-1.072-.584-1.72-.76-.82-.224-1.74-.122-2.41-.325-.335-.1-.58-.225-.722-.395-.141-.171-.186-.395-.05-.874.176-.618.1-1.154.02-1.583a3.74 3.74 0 01-.036-.268.979.979 0 01.012-.185c1.258-.33 2.37-1.456 3.034-2.662a8.3 8.3 0 00.755-1.92 6.7 6.7 0 00.182-1.73c.01-.47-.042-.94-.13-1.363a5.053 5.053 0 00-.399-1.228c-.108-.237-.209-.388-.32-.507a.646.646 0 00-.25-.174.296.296 0 00-.282.031.295.295 0 00-.135.247c-.004.121.077.236.182.294.025.014.049.03.062.049.087.118.192.314.294.543.203.459.36.996.405 1.542.047.547.024 1.1-.088 1.605a6.1 6.1 0 01-.398 1.285c-.622 1.386-1.776 2.478-3.003 2.514-.236-.92-.21-1.88.04-2.686.546-1.706 1.725-3.33 2.557-4.315.811-1.025 1.103-1.997 1.183-3.175.072-1.046.12-2.584.694-3.748.493-1.017 1.327-1.618 2.795-1.72.157-.01.312-.016.464-.016zm-5.3 3.67a.375.375 0 00-.368.378c.004.122.082.24.194.298.3.153.565.375.769.655.21.282.357.618.422.993a.365.365 0 00.432.308.37.37 0 00.303-.44c-.081-.467-.271-.886-.54-1.247-.27-.362-.61-.66-1.003-.854a.374.374 0 00-.209-.091z"/></svg>
                  Linux
                </a>
                <a v-if="getDownloads(product).web" :href="getDownloads(product).web" class="btn-primary flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                  在线使用
                </a>
              </template>
              <button v-if="product.status === 'coming'" disabled class="px-6 py-2 rounded-md font-medium bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed">
                敬请期待
              </button>
            </div>
          </div>

          <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6" v-if="getLatestVersion(product)">
            <span class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">v{{ getLatestVersion(product).version }}</span>
            <span v-if="getLatestVersion(product).release_date">更新于 {{ getLatestVersion(product).release_date }}</span>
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
          <section v-if="product.features && product.features.length > 0">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              功能亮点
            </h3>
            <div class="grid sm:grid-cols-2 gap-6">
              <div v-for="(feature, idx) in product.features" :key="idx" class="card">
                <template v-if="typeof feature === 'object'">
                  <h4 class="font-bold text-gray-900 dark:text-white mb-2">{{ feature.title }}</h4>
                  <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ feature.desc || feature.description }}</p>
                </template>
                <template v-else>
                  <h4 class="font-bold text-gray-900 dark:text-white">{{ feature }}</h4>
                </template>
              </div>
            </div>
          </section>

          <!-- Release Notes -->
          <section v-if="getLatestVersion(product)?.release_notes">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              更新日志
            </h3>
            <div class="card">
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ getLatestVersion(product).release_notes }}</p>
            </div>
          </section>
        </div>

        <!-- Right Column: Screenshots -->
        <div class="space-y-6">
          <template v-if="product.screenshots && product.screenshots.length > 0">
            <div v-for="(screenshot, idx) in product.screenshots" :key="idx" class="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <img :src="screenshot" :alt="`${product.name} 截图 ${idx + 1}`" class="w-full object-cover" />
            </div>
          </template>
          <template v-else>
            <div class="bg-gray-100 dark:bg-gray-800 rounded-lg aspect-[4/3] flex items-center justify-center text-gray-400 border border-gray-200 dark:border-gray-700">
              <span>暂无预览图</span>
            </div>
          </template>

          <!-- Banner -->
          <div v-if="product.banner" class="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <img :src="product.banner" :alt="`${product.name} Banner`" class="w-full object-cover" />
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
