<template>
  <van-image :src="fightScene1" :width="innerWidth" :height="innerHeight" fit="cover">
    <div class="top">
      <van-progress pivot-text="76%" stroke-width="16" color="#ee0a24" :percentage="76" />
    </div>

    <sprite-anime
      :width="innerWidth"
      :height="innerHeight"
      :characters="characters"
      style="position: absolute; inset: 0"
    />

    <van-floating-bubble v-model:offset="bubbleOffset">
      <van-popover
        placement="left"
        v-model:show="showPopover"
        :actions="actions"
        @select="onSelectAction"
      >
        <template #reference>
          <van-icon name="more-o" size="24" color="#fff" />
        </template>
      </van-popover>
    </van-floating-bubble>

    <div class="bottom">
      <van-progress pivot-text="100%" stroke-width="16" color="rgb(5, 184, 5)" :percentage="100" />
    </div>
  </van-image>
</template>
<script setup lang="ts">
import SpriteAnime from '@/components/SpriteAnime.vue'
import { ref } from 'vue'

const anneVideo = new URL('@/assets/videos/anne.webm', import.meta.url).href
const fightScene1 = new URL('@/assets/images/fight_scene1.jpg', import.meta.url).href

const innerWidth = ref(window.innerWidth)
const innerHeight = ref(window.innerHeight)

const characters = [
  {
    src: anneVideo,
    x: innerWidth.value * 0.5,
    y: 160,
    width: 200,
    height: 300,
  },
  {
    src: anneVideo,
    x: innerWidth.value * 0.2,
    y: innerHeight.value * 0.9,
    width: 100,
    height: 200,
  },
  {
    src: anneVideo,
    x: innerWidth.value * 0.4,
    y: innerHeight.value * 0.9,
    width: 100,
    height: 200,
  },
  {
    src: anneVideo,
    x: innerWidth.value * 0.6,
    y: innerHeight.value * 0.9,
    width: 100,
    height: 200,
  },
  {
    src: anneVideo,
    x: innerWidth.value * 0.8,
    y: innerHeight.value * 0.9,
    width: 100,
    height: 200,
  },
]

const bubbleOffset = ref({ x: innerWidth.value - 60, y: innerHeight.value / 2 })

// 战斗指挥系统
const showPopover = ref(false)
const actions = [
  { text: '查阅战报', icon: 'add-o' },
  { text: '强制冲锋', icon: 'more-o' },
  { text: '撤退', icon: 'music-o' },
]
const onSelectAction = (action: string) => {
  console.log('Selected action:', action)
}
</script>

<style scoped>
/* 主体布局 */
.top {
  position: absolute;
  top: 0;
  left: 0;
  height: 16px;
  width: 100%;
  background: transparent;
}
.bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 16px;
  width: 100%;
  background: transparent;
}
</style>
