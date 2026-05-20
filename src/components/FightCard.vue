<template>
  <div>
    <!-- 头部 -->
    <div class="panel-header">
      <span class="title">{{ title }}</span>
    </div>

    <!-- 分组 -->
    <div v-for="group in props.list" :key="group.name" class="group">
      <div class="group-title">{{ group.name }}</div>

      <div class="group-card">
        <div v-for="item in group.items" :key="item.id" class="activity-item">
          <!-- 左图标 -->
          <van-image fit="cover" :src="monster1" class="icon" />

          <!-- 中间内容 -->
          <div class="content">
            <div class="name">{{ item.master }}</div>
            <div class="desc">{{ item.slave }}</div>
          </div>

          <!-- 右时间 -->
          <div class="time">
            <div>{{ item.position }} 距离城镇{{ item.distance }}m</div>
            <div>{{ item.hp }}%</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const monster1 = new URL('@/assets/images/monsters/monster1.png', import.meta.url).href

interface Item {
  id: number
  master: string
  slave: string
  position: string
  distance: number
  hp: number
  icon: string
}

interface Group {
  name: string
  items: Item[]
}

const props = defineProps<{
  list: Group[]
  title: string
}>()
</script>

<style scoped>
/* 头部 */
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 12px 12px;
  border-radius: 8px 8px 0 0;

  font-size: 14px;
}

.title {
  color: #a53620; /* 橙红标题 */
  font-weight: 600;
  letter-spacing: 1px;
}

/* 分组 */
.group {
  margin-top: 2px;
}

.group-title {
  line-height: 26px;
  background: #f3f3f3;
  color: #67c23a; /* 绿色日期 */
  font-size: 13px;
  padding-left: 12px;
}

/* 卡片 */
.group-card {
  border-radius: 8px;
  overflow: hidden;
}

/* 每一行 */
.activity-item {
  display: flex;
  align-items: center;

  padding: 10px;
  border-bottom: 1px solid #ececec;
}

.activity-item:last-child {
  border-bottom: none;
}

/* 图标 */
.icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  margin-right: 10px;
  border: #d2e4f3 solid 2px;
  background: #f2f5f9;
}

/* 内容 */
.content {
  flex: 1;
}

.name {
  font-size: 14px;
  color: #323233;
}

.desc {
  font-size: 12px;
  color: #969799;
  margin-top: 2px;
}

/* 时间 */
.time {
  font-size: 12px;
  line-height: 20px;
  color: #c0c4cc;
  text-align: end;
}
</style>
