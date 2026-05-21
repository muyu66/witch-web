<template>
  <div ref="bookRef" class="scene">
    <div class="page">
      <div class="page-content">王国居民</div>
    </div>
    <div class="page">
      <div class="page-content">
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="npcFarmerPixel" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x3000 </van-col>
        </van-row>
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="npcFarmerPixel" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x50002 </van-col>
        </van-row>
      </div>
    </div>
    <div class="page">
      <div class="page-content">
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="npcFarmerPixel" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x122 </van-col>
        </van-row>
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="npcFarmerPixel" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x32 </van-col>
        </van-row>
      </div>
    </div>
    <div class="page">
      <div class="page-content">王国财政</div>
    </div>
    <div class="page">
      <div class="page-content">
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="coinGold" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x130 </van-col>
        </van-row>
        <van-row align="center" justify="space-between" style="width: 50%">
          <van-col span="8" offset="4">
            <van-image :src="coinSilver" :width="32" :height="32" />
          </van-col>
          <van-col span="10" offset="2"> x3320 </van-col>
        </van-row>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { PageFlip, SizeType } from 'page-flip'

const npcFarmerPixel = new URL('@/assets/characters/npc_farmer_pixel.png', import.meta.url).href
const coinGold = new URL('@/assets/images/coin_gold.png', import.meta.url).href
const coinSilver = new URL('@/assets/images/coin_silver.png', import.meta.url).href

const bookRef = ref()

onMounted(() => {
  const pageFlip = new PageFlip(bookRef.value, {
    width: 360,
    height: 560,
    usePortrait: true,
    size: 'fixed' as SizeType,
    maxShadowOpacity: 0.5,
    showCover: false,
    mobileScrollSupport: false,
  })

  // pageFlip.loadFromImages([castle, witchOffice, farmland])
  pageFlip.loadFromHTML(document.querySelectorAll('.page'))
})
</script>

<style scoped>
/* 场景 */
.scene {
  width: 100%;
  height: 100dvh;
  background-image: url('@/assets/images/desk.jpg');
  background-size: 150% 150%;
  background-repeat: no-repeat;
  background-position: center;
  overflow: hidden;
}
/* 书本页 */
.page {
  background-image: url('@/assets/images/book.png');
  background-size: 360px 560px;
  background-repeat: no-repeat;
  background-position: center;
}
/* 书本内容 */
.page-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 560px;
  width: 360px;
}
</style>
