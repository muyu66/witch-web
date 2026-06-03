<template>
  <!-- 仓库 -->
  <van-row>
    <van-col span="24" class="row-title border-green"> 负载 3000/30000 </van-col>
  </van-row>
  <van-row style="margin: 8px">
    <van-col span="24">
      <van-grid square :border="false" :column-num="4">
        <van-grid-item>
          <avatar-slot width="72" height="72" :count="33">
            <van-image :src="farmland" width="72" height="72">
              <div class="avatar-label avatar-label-num">农田</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
        <van-grid-item>
          <avatar-slot width="72" height="72" :count="33">
            <van-image :src="farmland" width="72" height="72">
              <div class="avatar-label avatar-label-num">农田</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
      </van-grid>
    </van-col>
  </van-row>
</template>
<script setup lang="ts">
import AvatarSlot from '@/components/AvatarSlot.vue'
const farmland = new URL('@/assets/icons/farmland.png', import.meta.url).href
</script>

<style scoped>
.row-title {
  display: flex;
  align-items: center;
  font-size: 17px;
  font-weight: 600;
  padding: 8px 10px;
  background: #fff7ef;
}

/* 工作 */
.border-red {
  border-left: 4px solid #f10606;
}

/* 工作 */
.border-yellow {
  border-left: 4px solid #ecd60d;
}

/* 产出 */
.border-green {
  border-left: 4px solid #0daa0d;
}

/* 头像框底部标签 */
.avatar-label {
  position: absolute;
  bottom: 0;
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #fff;
  background: rgba(0, 0, 0, 0.4);
}
/* 头像框底部标签 对于数字加大字号 */
.avatar-label-num {
  font-size: 14px;
}

:deep(.van-grid-item__content) {
  padding: 0px;
}
</style>
