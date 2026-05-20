<template>
  <div ref="container" class="sprite-anime"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { Application, Assets, Sprite, Texture } from 'pixi.js'

// =========================
// 类型定义
// =========================
interface CharacterLayer {
  src: string
  x?: number
  y?: number
  width?: number
  height?: number
}

// =========================
// Props
// =========================
const props = defineProps<{
  width?: number
  height?: number
  background?: string | null
  characters?: CharacterLayer[]
}>()

// 默认值
const width = props.width ?? 400
const height = props.height ?? 600

// =========================
// 状态
// =========================
const container = ref<HTMLDivElement | null>(null)

let app: Application | null = null
let sprites: Sprite[] = []
let textures: Texture[] = [] // 用于销毁

// =========================
// 生命周期
// =========================
onMounted(async () => {
  app = new Application()

  await app.init({
    width,
    height,
    backgroundAlpha: 0, // 透明背景
    antialias: true,
    background: 'transparent',
  })

  container.value!.appendChild(app.canvas)

  await buildScene()
})

onBeforeUnmount(() => {
  cleanup()
})

// 监听 props 变化（深度）
watch(
  () => [props.background, props.characters],
  async () => {
    await buildScene()
  },
  { deep: true },
)

// =========================
// 构建场景
// =========================
async function buildScene() {
  if (!app) return

  cleanupScene()

  // ---------- 背景 ----------
  if (props.background) {
    const bg = await createVideoSprite(props.background)

    bg.anchor.set(0.5)
    bg.x = width / 2
    bg.y = height / 2
    bg.width = width
    bg.height = height

    bg.zIndex = 0

    app.stage.addChild(bg)
    sprites.push(bg)
  }

  // ---------- 角色 ----------
  const list = props.characters ?? []

  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    if (item == null) continue

    const sp = await createVideoSprite(item.src)

    sp.anchor.set(0.5)

    sp.x = item.x ?? width / 2
    sp.y = item.y ?? height / 2

    if (item.width) sp.width = item.width
    if (item.height) sp.height = item.height

    sp.zIndex = 10 + i

    app.stage.addChild(sp)
    sprites.push(sp)
  }

  app.stage.sortableChildren = true
}

// =========================
// 创建视频 Sprite
// =========================
async function createVideoSprite(src: string): Promise<Sprite> {
  const texture = await Assets.load<Texture>(src)

  textures.push(texture)

  const sprite = new Sprite(texture)

  const video = texture.source.resource as HTMLVideoElement

  // 浏览器自动播放策略
  video.muted = true
  video.loop = true
  video.playsInline = true

  try {
    await video.play()
  } catch (e) {
    console.warn('Video play failed:', e)
  }

  return sprite
}

// =========================
// 清理当前场景
// =========================
function cleanupScene() {
  if (!app) return

  // 停止视频
  for (const sp of sprites) {
    const video = sp.texture?.source?.resource as HTMLVideoElement
    if (video) {
      video.pause()
      video.src = ''
    }
  }

  app.stage.removeChildren()

  sprites = []

  // 销毁纹理
  for (const tex of textures) {
    tex.destroy(true)
  }
  textures = []
}

// =========================
// 全量销毁
// =========================
function cleanup() {
  cleanupScene()

  if (app) {
    app.destroy(true)
    app = null
  }
}
</script>

<style scoped>
.sprite-anime {
  display: inline-block;
}
</style>
