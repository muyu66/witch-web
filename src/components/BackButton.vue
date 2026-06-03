<!-- BackButton.vue -->
<template>
  <button class="back-button medieval-btn" @click="$router.back()">
    <span class="btn-inner">
      <slot><van-icon name="arrow-left" size="24" /></slot>
    </span>
  </button>
</template>

<style scoped>
.back-button {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + 10px);
  left: 10px;
  z-index: 9999;

  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #fff;
  background: linear-gradient(180deg, #5a6fd6 0%, #4159aa 50%, #2f3f85 100%);
  border-radius: 50%;
}

.medieval-btn {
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
  border-radius: 50%;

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
