<template>
  <div class="night-rain-bg">
    <div class="night-rain-bg__sky"></div>
    <div class="night-rain-bg__fog"></div>

    <div v-for="drop in drops" :key="drop.id" class="night-rain-bg__drop" :style="drop.style"></div>

    <div class="night-rain-bg__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
type DropStyle = Record<string, string>

const drops = Array.from({ length: 80 }, (_, index) => {
  const left = Math.random() * 100
  const duration = 0.45 + Math.random() * 0.7
  const delay = Math.random() * 2
  const opacity = 0.08 + Math.random() * 0.22
  const scale = 0.8 + Math.random() * 0.8
  const height = 8 + Math.random() * 16
  const blur = Math.random() * 0.6

  return {
    id: index,
    style: {
      left: `${left}%`,
      '--dur': `${duration}s`,
      '--delay': `${delay}s`,
      '--opacity': `${opacity}`,
      '--scale': `${scale}`,
      '--h': `${height}px`,
      '--blur': `${blur}px`,
    } as DropStyle,
  }
})
</script>

<style scoped>
.night-rain-bg {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 50% 25%,
      rgba(80, 95, 130, 0.35) 0%,
      rgba(18, 22, 34, 0.12) 26%,
      transparent 45%
    ),
    linear-gradient(180deg, #151a28 0%, #0b0e16 55%, #07090e 100%);
}

/* 天空暗层 */
.night-rain-bg__sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 15%, rgba(255, 255, 255, 0.04) 0 2px, transparent 3px),
    radial-gradient(circle at 70% 10%, rgba(255, 255, 255, 0.03) 0 1px, transparent 2px),
    radial-gradient(circle at 85% 22%, rgba(255, 255, 255, 0.035) 0 1.5px, transparent 3px);
  opacity: 0.6;
  pointer-events: none;
}

/* 雾层 */
.night-rain-bg__fog {
  position: absolute;
  inset: -20% 0 0 0;
  background:
    linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.02) 35%, transparent 70%),
    radial-gradient(circle at 50% 70%, rgba(255, 255, 255, 0.06), transparent 58%);
  filter: blur(10px);
  opacity: 0.8;
  animation: fogMove 18s linear infinite;
  pointer-events: none;
}

/* 雨滴 */
.night-rain-bg__drop {
  position: absolute;
  top: -20%;
  width: 1.5px;
  height: var(--h);
  border-radius: 999px;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0) 0%,
    rgba(190, 210, 255, var(--opacity)) 35%,
    rgba(255, 255, 255, 0.55) 100%
  );
  opacity: 0.9;
  filter: blur(var(--blur));
  transform: translate3d(0, 0, 0) scaleX(var(--scale));
  animation: rainFall var(--dur) linear var(--delay) infinite;
  pointer-events: none;
}

.night-rain-bg__drop::after {
  content: '';
  position: absolute;
  left: -1px;
  bottom: -6px;
  width: 4px;
  height: 10px;
  border-radius: 50%;
  background: rgba(180, 205, 255, 0.16);
  filter: blur(1px);
}

/* 内容层 */
.night-rain-bg__content {
  position: relative;
  z-index: 2;
  min-height: 100vh;
}

/* 雨落下动画 */
@keyframes rainFall {
  0% {
    transform: translate3d(0, -10vh, 0) scaleX(var(--scale));
    opacity: 0;
  }
  10% {
    opacity: 0.9;
  }
  100% {
    transform: translate3d(0, 120vh, 0) scaleX(var(--scale));
    opacity: 0;
  }
}

/* 雾移动 */
@keyframes fogMove {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(6%);
  }
}
</style>
