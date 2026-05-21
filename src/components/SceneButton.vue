<template>
  <button class="medieval-btn">
    <span class="btn-inner">
      <slot>{{ props.title }}</slot>
    </span>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
}>()
</script>

<style scoped>
.medieval-btn {
  position: relative;
  display: inline-block;

  width: 100px;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

/* 内层（主体） */
.btn-inner {
  width: 100%;
  height: 36px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 14px;
  letter-spacing: 1px;
  color: #fff;

  /* 金属渐变 */
  background: linear-gradient(180deg, #5a6fd6 0%, #4159aa 50%, #2f3f85 100%);
  opacity: 0.9;

  /* 圆角 */
  border-radius: 8px;

  /* 外框（浮雕感） */
  border: 2px solid #dfe6ff;

  /* 内阴影（压进去） */
  box-shadow:
    inset 0 2px 4px rgba(255, 255, 255, 0.3),
    inset 0 -2px 4px rgba(0, 0, 0, 0.4),
    0 2px 6px rgba(0, 0, 0, 0.5);

  transition: all 0.15s ease;
}

/* hover：发光 */
.medieval-btn:hover .btn-inner {
  box-shadow:
    inset 0 2px 4px rgba(255, 255, 255, 0.4),
    inset 0 -2px 6px rgba(0, 0, 0, 0.5),
    0 0 10px rgba(65, 89, 170, 0.6),
    0 4px 10px rgba(0, 0, 0, 0.6);
}

/* 点击：按下去 */
.medieval-btn:active .btn-inner {
  transform: translateY(2px);

  box-shadow:
    inset 0 3px 6px rgba(0, 0, 0, 0.6),
    0 1px 2px rgba(0, 0, 0, 0.5);
}
</style>
