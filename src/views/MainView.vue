<template>
  <main>
    <!-- 导航栏 -->
    <van-nav-bar class="nav-bar">
      <template #left>
        <!-- 金币 -->
        <div class="title-flex">
          100
          <van-image width="24" height="24" fit="cover" :src="coinGold" />
          3000
          <van-image width="24" height="24" fit="cover" :src="coinSiver" />
        </div>
      </template>
      <template #right>
        <!-- 更多按钮 -->
        <div class="title-flex">
          王历200年·春
          <van-icon name="ellipsis" style="margin-left: 10px" color="#fff" size="26" />
        </div>
      </template>
    </van-nav-bar>

    <!-- 城堡图片 -->
    <div style="background-color: #000; height: 224px; width: 100%">
      <transition name="fade" mode="out-in">
        <van-image
          :key="currBuilding"
          class="bg-image"
          width="100%"
          height="224"
          fit="cover"
          :src="currBuildingImage"
        >
          <van-barrage
            v-model="barrageList"
            :rows="3"
            :duration="8000"
            :delay="2000"
            ref="barrage"
            :auto-play="true"
            class="barrage-layer"
          />
          <div class="overlay">
            <SceneButton
              v-for="button in currBuildingConfig.buttons"
              :title="button.name"
              :key="button.name"
              @click="goView(button.to)"
            />
          </div>
        </van-image>
      </transition>
    </div>

    <!-- 菜单 -->
    <div class="card shadow" style="margin-top: 12px">
      <van-grid :column-num="5" icon-size="40" clickable>
        <van-grid-item key="m1" :icon="witch" text="城堡" @click="store.switchBuilding('castle')" />
        <van-grid-item
          key="m2"
          :icon="witch"
          text="女巫联盟"
          @click="store.switchBuilding('witchOffice')"
        />
        <van-grid-item key="m3" :icon="witch" text="建筑" />
        <van-grid-item
          key="m4"
          :icon="witch"
          text="市政厅"
          @click="store.switchBuilding('townHall')"
        />
        <van-grid-item
          key="m5"
          :icon="witch"
          text="农田"
          @click="store.switchBuilding('farmland')"
        />
        <van-grid-item key="m6" :icon="witch" text="冥想室" />
        <van-grid-item key="m7" :icon="witch" text="军队编制" />
        <van-grid-item key="m8" :icon="witch" text="治安所" />
        <van-grid-item key="m9" :icon="witch" text="小型工厂" />
        <van-grid-item key="m10" :icon="witch" text="交易所" />
        <van-grid-item key="m11" :icon="witch" text="仓库" />
      </van-grid>
    </div>

    <!-- 公告 -->
    <div class="card" style="margin-top: 8px">
      <van-notice-bar background="#7e8793" color="#fff" :scrollable="false" mode="link">
        更新: 支持xxxx
      </van-notice-bar>
    </div>

    <!-- 保卫战 -->
    <div class="card" style="margin-top: 12px">
      <FightCard title="保卫战" :list="fightDefData" @click="goView('fight')" />
    </div>

    <!-- 讨伐战 -->
    <div class="card" style="margin-top: 12px">
      <FightCard title="讨伐战" :list="fightAttData" />
    </div>

    <!-- 副菜单 -->
    <div class="card shadow" style="margin-top: 18px">
      <van-grid :column-num="4" icon-size="40" clickable>
        <van-grid-item
          key="m1"
          :icon="witch"
          text="女巫图鉴"
          @click="currBuilding = 'witchOffice'"
        />
        <van-grid-item key="m2" :icon="witch" text="成就" />
        <van-grid-item key="m3" :icon="witch" text="收集" />
      </van-grid>
    </div>

    <div class="card" style="margin-top: 12px">@Copryright 2022</div>
  </main>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

const router = useRouter()
import FightCard from '@/components/FightCard.vue'
import SceneButton from '@/components/SceneButton.vue'
import { useBuildingStore } from '@/stores/buildings'
import { storeToRefs } from 'pinia'
import type { BarrageInstance } from 'vant'
import { ref } from 'vue'

const coinGold = new URL('@/assets/images/coin_gold.png', import.meta.url).href
const coinSiver = new URL('@/assets/images/coin_silver.png', import.meta.url).href
const witch = new URL('@/assets/icons/witch.png', import.meta.url).href

const store = useBuildingStore()
const { currBuilding, currBuildingImage, currBuildingConfig } = storeToRefs(store)

const barrageList = ref([
  { id: 100, text: '轻可定VantUI制的量' },
  { id: 101, text: '可定可定VantUI制的制的' },
  { id: 102, text: '移可定制的动端' },
  { id: 103, text: 'V组VantUI件库ue' },
  { id: 104, text: '组件VaVantUIntUI库' },
  { id: 105, text: 'V组VantUI件库ue' },
  { id: 106, text: '66VantUI6' },
])
const barrage = ref<BarrageInstance>()

const goView = (url: string, delay?: number) => {
  setTimeout(() => {
    router.push(url)
  }, delay || 150) // 等按钮动画
}

const fightDefData = [
  {
    name: '长矛恶魔队',
    items: [
      {
        id: 1,
        master: '长矛恶魔',
        slave: '奴隶恶魔 x4',
        position: '野外',
        distance: 500,
        hp: 100,
        icon: 'xxx.png',
      },
    ],
  },
  {
    name: '长矛恶魔队',
    items: [
      {
        id: 2,
        master: '长矛恶魔',
        slave: '奴隶恶魔 x4',
        position: '野外',
        distance: 500,
        hp: 100,
        icon: 'xxx.png',
      },
    ],
  },
  {
    name: '长矛恶魔队',
    items: [
      {
        id: 2,
        master: '长矛恶魔 x2',
        slave: '奴隶恶魔 x4',
        position: '野外',
        distance: 500,
        hp: 100,
        icon: 'xxx.png',
      },
    ],
  },
]

const fightAttData = [
  {
    name: '骑士纳特队',
    items: [
      {
        id: 1,
        master: '骑士纳特',
        slave: '轻装骑兵 x10 民兵 x400',
        position: '野外',
        distance: 500,
        hp: 100,
        icon: 'xxx.png',
      },
    ],
  },
]
</script>

<style scoped>
main {
  background-color: #d2e1f5;
}
/* 卡片 */
.card {
  background-color: #fff;
  width: 96%;
  margin: 0 auto;
  /* 圆角 */
  border-radius: 8px;
  overflow: hidden;
}
/* 导航栏 */
.nav-bar {
  background-color: #4a89dc;
}
/* 标题flex效果 */
.title-flex {
  color: #fff;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: left;
  gap: 2px;
}

/* 卡片悬浮 */
.shadow {
  /* 悬浮效果 */
  transform: translateY(-6px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.15);
}

/* 图片切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 背景层 父容器 */
.bg-image {
  position: relative;
  z-index: 1;
}
/* 弹幕层 */
.barrage-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
}
/* 按钮层 */
.overlay {
  position: absolute;
  inset: 0;

  display: flex;
  flex-direction: column; /* 关键：改成纵向 */

  justify-content: space-evenly; /* 垂直平均分布 */
  align-items: flex-end; /* 水平靠右 */

  padding-right: 8px; /* 可选：离右边一点距离 */

  z-index: 3;
}
</style>
