<template>
  <SpriteAnime
    ref="targetSwipeWatch"
    :height="innerHeight"
    :width="innerWidth"
    :characters="characters"
  />
  <van-floating-panel v-model:height="currentHeight" style="background: #181a1c" :anchors="anchors">
    <div style="margin: 0 4px">
      <van-grid
        class="black-grid"
        gutter="8"
        :border="false"
        :column-num="4"
        style="margin-top: 10px"
      >
        <van-grid-item v-for="item in witchData" :key="item.id" v-memo="[item.id]">
          <template #default>
            <WitchCard
              :bg="item.bg"
              :avatar="item.avatar"
              :name="item.name"
              :tag="item.tag"
              :tier="item.tier"
              :stars="item.stars"
              :desc="item.desc"
            />
          </template>
        </van-grid-item>
      </van-grid>
    </div>
  </van-floating-panel>

  <!-- 背景特效 -->
  <NightRain />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useSwipe } from '@vueuse/core'
import NightRain from '@/components/NightRain.vue'
import WitchCard from '@/components/WitchCard.vue'
import SpriteAnime from '@/components/SpriteAnime.vue'
const anneVideo = new URL('@/assets/videos/anne.webm', import.meta.url).href

const anchors = [0, Math.round(0.7 * window.innerHeight), window.innerHeight]
const currentHeight = ref(anchors[1])
// 监听手势滑动
const targetSwipeWatch = ref<HTMLElement | null>(null)

// 监听手势滑动
const { direction } = useSwipe(targetSwipeWatch, {
  threshold: 50, // 滑动触发阈值（像素）
  onSwipeEnd() {
    // 只在完全收起时响应
    if (currentHeight.value === anchors[0] && direction.value === 'up') {
      currentHeight.value = anchors[1]
    }
  },
})

const innerWidth = ref(window.innerWidth)
const innerHeight = ref(window.innerHeight)

const characters = [
  {
    src: anneVideo,
    x: innerWidth.value / 2,
    y: innerHeight.value / 2,
    width: innerWidth.value,
    height: innerHeight.value,
  },
]

const witchData = [
  {
    id: 1,
    name: '安妮',
    tag: '元素',
    tier: 'T0',
    stars: 5,
    desc: '火焰精通',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
  {
    id: 2,
    name: '葛拉娜德',
    tag: '全环境',
    tier: 'T0',
    stars: 5,
    desc: '魔法核心辅助',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
  {
    id: 3,
    name: '葛拉娜德',
    tag: '全环境',
    tier: 'T0',
    stars: 5,
    desc: '魔法核心辅助',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
  {
    id: 4,
    name: '葛拉娜德',
    tag: '全环境',
    tier: 'T0',
    stars: 5,
    desc: '魔法核心辅助',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
  {
    id: 4,
    name: '葛拉娜德',
    tag: '全环境',
    tier: 'T0',
    stars: 5,
    desc: '魔法核心辅助',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
  {
    id: 4,
    name: '葛拉娜德',
    tag: '全环境',
    tier: 'T0',
    stars: 5,
    desc: '魔法核心辅助',
    avatar: '/img/a.png',
    bg: '/img/bg1.png',
  },
]
</script>

<style scoped>
:deep(.van-floating-panel__content) {
  background: transparent;
  margin: 0;
  padding: 0;
}

:deep(.van-grid-item__content) {
  padding: 0;
  background: transparent;
}
</style>
