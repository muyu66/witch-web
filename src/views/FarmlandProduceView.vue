<template>
  <van-row align="center" style="background: #eeeeee; height: 120px">
    <van-col span="6" offset="2">
      <van-image class="img-box" :src="farmland" />
    </van-col>
    <van-col span="16">
      <van-row>
        <van-col span="24" class="title">生产计划</van-col>
      </van-row>
    </van-col>
  </van-row>

  <!-- 生产 -->
  <van-row>
    <van-col span="24" class="row-title border-red">
      生产
      <van-icon name="info-o" style="margin-left: 6px" />
    </van-col>
  </van-row>
  <van-row style="margin: 8px">
    <van-col span="24">
      <van-grid square :border="false" :column-num="4" :clickable="false">
        <van-grid-item>
          <avatar-slot width="72" height="72" @click="selectProduction(1)">
            <van-icon name="setting-o" size="36" color="#aaa" />
          </avatar-slot>
        </van-grid-item>
        <van-grid-item v-for="item in activeProductionList" :key="item.id">
          <van-popover
            trigger="manual"
            :show="activePopoverId === item.id"
            @update:show="
              (val) => {
                if (!val) activePopoverId = null
              }
            "
          >
            <div class="stepper-wrap">
              <van-stepper input-width="60px" min="0" max="1000" integer v-model="item.value" />
            </div>

            <template #reference>
              <avatar-slot width="72" height="72" @click="setActivePopoverId(item.id)">
                <van-image :src="grape" width="72" height="72">
                  <div class="avatar-label avatar-label-num">{{ item.value }}</div>
                </van-image>
              </avatar-slot>
            </template>
          </van-popover>
        </van-grid-item>
      </van-grid>
    </van-col>
  </van-row>

  <!-- 工作 -->
  <van-row>
    <van-col span="24" class="row-title border-yellow">
      工作
      <van-icon name="info-o" style="margin-left: 6px" />
    </van-col>
  </van-row>
  <van-row style="margin: 8px">
    <van-col span="24">
      <van-grid square :border="false" :column-num="4" :clickable="false">
        <van-grid-item>
          <avatar-slot width="72" height="72" @click="selectWitch(1)">
            <van-icon name="setting-o" size="36" color="#aaa" />
          </avatar-slot>
        </van-grid-item>
        <van-grid-item v-for="item in activeWitchList" :key="item.id">
          <avatar-slot width="72" height="72">
            <van-image :src="anneAvatarPixel" width="72" height="72">
              <div class="avatar-label">{{ item.skillName }}</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
      </van-grid>
    </van-col>
  </van-row>

  <!-- 需求 -->
  <van-row>
    <van-col span="24" class="row-title border-green">
      预计需求
      <van-icon name="info-o" style="margin-left: 6px" />
    </van-col>
  </van-row>
  <van-row style="margin: 8px">
    <van-col span="24">
      <van-grid square :border="false" :column-num="4">
        <van-grid-item>
          <avatar-slot width="72" height="72">
            <van-image :src="npcFarmerPixel" width="72" height="72">
              <div class="avatar-label avatar-label-num">1000</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
        <van-grid-item>
          <avatar-slot width="72" height="72">
            <van-image :src="farmland" width="72" height="72">
              <div class="avatar-label avatar-label-num">50</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
        <van-grid-item v-for="value in 13" :key="value">
          <avatar-slot width="72" height="72">
            <van-image :src="farmland" width="72" height="72">
              <div class="avatar-label avatar-label-num">50</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
      </van-grid>
    </van-col>
  </van-row>

  <!-- 生产选择面板 -->
  <van-action-sheet v-model:show="showProductionChoose">
    <div style="margin: 10px">
      <van-grid square :border="false" :column-num="4">
        <van-grid-item v-for="index in 37" :key="index" @click="toggle(index)">
          <avatar-slot
            width="72"
            height="72"
            :class="{ active: activeProductionList.map((v) => v.id).includes(index) }"
          >
            <van-image :src="grape" width="72" height="72">
              <div class="avatar-label">葡萄</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
      </van-grid>
    </div>
  </van-action-sheet>

  <!-- 女巫选择面板 -->
  <van-action-sheet v-model:show="showWitchChoose">
    <div style="margin: 10px">
      <van-grid square :border="false" :column-num="4">
        <van-grid-item v-for="index in 7" :key="index" @click="toggleWitch(index)">
          <avatar-slot
            width="72"
            height="72"
            :class="{ active: activeWitchList.map((v) => v.id).includes(index) }"
          >
            <van-image :src="anneAvatarPixel" width="72" height="72">
              <div class="avatar-label">精准切割Ⅱ</div>
            </van-image>
          </avatar-slot>
        </van-grid-item>
      </van-grid>
    </div>
  </van-action-sheet>
</template>
<script setup lang="ts">
import AvatarSlot from '@/components/AvatarSlot.vue'
import { ref } from 'vue'
const farmland = new URL('@/assets/icons/farmland.png', import.meta.url).href
const anneAvatarPixel = new URL('@/assets/characters/anne_avatar_pixel.png', import.meta.url).href
const npcFarmerPixel = new URL('@/assets/characters/npc_farmer_pixel.png', import.meta.url).href
const grape = new URL('@/assets/items/grape.png', import.meta.url).href

// 选择产品
const showProductionChoose = ref(false)
const activePopoverId = ref<number | null>(null)
const activeProductionList = ref([] as { id: number; value: number }[])
const selectProduction = (id: number) => {
  showProductionChoose.value = true
}
const setActivePopoverId = (id: number) => {
  activePopoverId.value = activePopoverId.value === id ? null : id
}
const toggle = (i: number) => {
  const idx = activeProductionList.value.findIndex((v) => v.id === i)
  if (idx > -1) {
    activeProductionList.value.splice(idx, 1)
  } else {
    activeProductionList.value.push({ id: i, value: 0 })
  }
}

// 选择女巫
const showWitchChoose = ref(false)
const activeWitchList = ref([] as { id: number; skillName: string }[])
const selectWitch = (id: number) => {
  showWitchChoose.value = true
}
const toggleWitch = (i: number) => {
  const idx = activeWitchList.value.findIndex((v) => v.id === i)
  if (idx > -1) {
    activeWitchList.value.splice(idx, 1)
  } else {
    activeWitchList.value.push({ id: i, skillName: '精准切割Ⅱ' })
  }
}
</script>

<style scoped>
.title {
  align-items: center;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: 2px;
  text-align: center;
}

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

/* 头像框文字 */
.avatar-text {
  color: #9c9d9c;
}

:deep(.van-grid-item__content) {
  padding: 0px;
}

/* 数字输入框样式 */
.stepper-wrap {
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中（可选） */
  margin: 10px 10px;
}

/* 选中产物的样式和动画 */
.active {
  border: 2px solid #ff7a00;
  box-shadow:
    0 0 6px rgba(255, 122, 0, 0.8),
    0 0 12px rgba(255, 122, 0, 0.5);
  transform: scale(1.05);
  transition: all 0.15s ease;
}
.avatar-slot {
  transition: all 0.15s ease;
}
</style>
