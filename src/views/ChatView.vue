<template>
  <div class="gal" @click="next">
    <!-- dialog 类型 -->
    <div v-if="current?.type === 'dialog'" class="scene">
      <img class="bg" :src="current.background" />

      <div class="dialog-box">
        <div v-if="current.speaker" class="speaker">
          {{ current.speaker }}
        </div>
        <div class="text">
          {{ current.text }}
        </div>
      </div>
    </div>

    <!-- transition 类型 -->
    <div v-else-if="current?.type === 'transition'" class="transition">
      {{ current.text }}
    </div>

    <!-- end -->
    <div v-else class="end">剧情结束</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const book = new URL('@/assets/images/town_hall.jpg', import.meta.url).href

type Scene =
  | {
      type: 'dialog'
      background: string
      speaker?: string
      text: string
    }
  | {
      type: 'transition'
      text: string
    }
export type Script = {
  id: number
  scenes: Scene[]
}

const props = defineProps<{
  scriptId: number
}>()

const index = ref(0)

const current = computed(() => scripts[0]?.scenes[index.value])

const next = () => {
  console.log(index.value)
  if (scripts[0] === undefined) {
    router.back()
    return
  }
  if (index.value < scripts[0].scenes.length - 1) {
    // 正常下一步
    index.value++
  } else {
    // 已经是最后一步了
    router.back()
  }
}

const scripts: Script[] = [
  {
    id: 1,
    scenes: [
      {
        type: 'dialog',
        background: book,
        speaker: '女巫',
        text: '这片土地正在被黑暗侵蚀……',
      },
      {
        type: 'dialog',
        background: book,
        speaker: '你',
        text: '我该怎么做？',
      },
      {
        type: 'transition',
        text: '三天后，王国边境',
      },
      {
        type: 'dialog',
        background: book,
        speaker: '骑士',
        text: '敌人已经逼近城墙。',
      },
    ],
  },
]
</script>

<style scoped>
.gal {
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

/* ===== 背景场景 ===== */
.scene {
  position: relative;
  width: 100%;
  height: 100%;
}

.bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ===== 对话框 ===== */
.dialog-box {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  height: 180px;

  background: rgba(20, 14, 10, 0.85);
  border-top: 2px solid #c9b37a;

  padding: 16px 20px;

  color: #fff;
}

.speaker {
  font-size: 14px;
  color: #c9b37a;
  margin-bottom: 6px;
}

.text {
  font-size: 16px;
  line-height: 1.6;
}

/* ===== 过渡场景 ===== */
.transition {
  width: 100%;
  height: 100%;
  background: #000;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #fff;
  font-size: 18px;
  letter-spacing: 2px;
}

/* ===== end ===== */
.end {
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}
</style>
