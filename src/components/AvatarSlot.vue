<template>
  <div class="border">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
interface Props {
  width?: string
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  width: '48',
  height: '48',
})
</script>

<style scoped>
.border {
  width: v-bind('props.width + "px"');
  height: v-bind('props.height + "px"');
  border-radius: 8px;
  margin-right: 10px;
  border: #d2e4f3 solid 2px;
  background: #f2f5f9;

  display: grid;
  place-items: center;

  overflow: hidden;
}

/* 限制 van-image */
.border :deep(.van-image) {
  width: 100%;
  height: 100%;
}

/* 限制内部 img */
.border :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
