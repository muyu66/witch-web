<template>
  <div class="card">
    <!-- 图片铺满 -->
    <img class="cover" :src="anneAvatar" />

    <!-- 底部遮罩 -->
    <div class="mask"></div>

    <!-- UI -->
    <div class="content">
      <!-- 顶部 -->
      <div class="card-top">
        <span class="tag">{{ tag }}</span>
      </div>

      <!-- 中间占位（撑开空间） -->
      <div class="spacer"></div>

      <!-- 底部 -->
      <div class="bottom">
        <div class="name">{{ name }}</div>

        <div class="stars">
          <span v-for="i in props.stars" :key="i">★</span>
        </div>
      </div>

      <div class="desc">{{ desc }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
const anneAvatar = new URL('@/assets/characters/anne_avatar.png', import.meta.url).href

interface Props {
  bg?: string
  avatar: string
  name: string
  tag: string
  tier: string
  stars?: number
  desc?: string
}

const props = withDefaults(defineProps<Props>(), {
  stars: 5,
})
</script>

<style scoped>
.card {
  position: relative;
  overflow: hidden;
  color: #fff;
  width: 100%;
  height: 150px;
  border-radius: 4px;

  background: #7f3635; /* ✅ 纯色背景 */
}

/* ✅ 图片铺满 */
.cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center 20%; /* 👈 控制人物脸的位置 */

  z-index: 1;
}

/* ✅ 底部遮罩（重点） */
.mask {
  position: absolute;
  inset: 0;

  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 40%,
    /* 上面透明 */ rgba(0, 0, 0, 0.7) 65%,
    /* 中间开始变暗 */ rgba(0, 0, 0, 0.9) 100% /* 底部最黑 */
  );

  z-index: 2;
}

.tag {
  background: rgba(0, 0, 0, 0.4);
  padding: 2px 6px;
  border-radius: 6px;
}

.tier-text {
  background: #ff4d4f;
  padding: 2px 6px;
  border-radius: 6px;
  font-weight: bold;
}

.content {
  position: relative;
  z-index: 3;

  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 2px 4px;
}

/* 顶部 */
.card-top {
  display: flex;
  justify-content: right;
  font-size: 12px;
}

/* ✅ 中间撑开 */
.spacer {
  flex: 1;
}

/* ✅ 底部整体 */
.bottom {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 2px;
  padding-bottom: 2px;
}

/* 文本 */
.name {
  font-size: 14px;
  font-weight: bold;
}

.stars {
  color: gold;
  font-size: 8px;
}

.desc {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-top: 2px solid rgba(255, 255, 255, 0.15);
  font-size: 12px;
  width: 100%;
  opacity: 0.8;
  padding: 4px 0;
}
</style>
