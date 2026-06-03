<template>
  <div class="board">
    <div class="scroll">
      <div class="category-card" v-for="cat in categories" :key="cat.id">
        <!-- 卡片头 -->
        <div class="card-header">
          <div class="title">{{ cat.name }}</div>
          <div class="desc">{{ cat.desc }}</div>
        </div>

        <!-- 科技网格 -->
        <div class="grid">
          <div
            v-for="node in cat.nodes"
            :key="node.id"
            class="node"
            :class="node.status"
            @click="onClick(node)"
          >
            <div class="icon">{{ node.icon }}</div>
            <div class="name">{{ node.name }}</div>

            <!-- 状态遮罩 -->
            <div v-if="node.status === 'upgrading'" class="mask">{{ node.remaining }}s</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const techCategories = [
  {
    id: 'agri',
    name: '农业科技',
    desc: '提升粮食与资源产出',
    nodes: [
      { id: 'a1', name: '基础耕作', icon: '🌱', row: 0, col: 0, status: 'done' },
      { id: 'a2', name: '灌溉系统', icon: '💧', row: 0, col: 1, status: 'locked' },
      { id: 'a3', name: '有机肥料', icon: '🪱', row: 1, col: 0, status: 'locked' },
      { id: 'a4', name: '自动收割', icon: '🚜', row: 1, col: 1, status: 'locked' },
    ],
  },
  {
    id: 'build',
    name: '建筑科技',
    desc: '提升建筑效率与容量',
    nodes: [
      { id: 'b1', name: '木工', icon: '🪵', row: 0, col: 0, status: 'done' },
      { id: 'b2', name: '石匠', icon: '🧱', row: 0, col: 1, status: 'locked' },
      { id: 'b3', name: '结构优化', icon: '🏗️', row: 1, col: 0, status: 'locked' },
      { id: 'b4', name: '城市规划', icon: '🗺️', row: 1, col: 1, status: 'locked' },
    ],
  },

  {
    id: 'magic',
    name: '魔法研究',
    desc: '女巫与魔法能力强化',
    nodes: [
      { id: 'm1', name: '基础魔法', icon: '✨', row: 0, col: 0, status: 'done' },
      { id: 'm2', name: '元素掌控', icon: '🔥', row: 0, col: 1, status: 'locked' },
      { id: 'm3', name: '召唤术', icon: '🌀', row: 1, col: 0, status: 'locked' },
      { id: 'm4', name: '禁术研究', icon: '📜', row: 1, col: 1, status: 'locked' },
    ],
  },
  {
    id: 'build',
    name: '建筑科技',
    desc: '提升建筑效率与容量',
    nodes: [
      { id: 'b1', name: '木工', icon: '🪵', row: 0, col: 0, status: 'done' },
      { id: 'b2', name: '石匠', icon: '🧱', row: 0, col: 1, status: 'locked' },
      { id: 'b3', name: '结构优化', icon: '🏗️', row: 1, col: 0, status: 'locked' },
      { id: 'b4', name: '城市规划', icon: '🗺️', row: 1, col: 1, status: 'locked' },
    ],
  },

  {
    id: 'magic',
    name: '魔法研究',
    desc: '女巫与魔法能力强化',
    nodes: [
      { id: 'm1', name: '基础魔法', icon: '✨', row: 0, col: 0, status: 'done' },
      { id: 'm2', name: '元素掌控', icon: '🔥', row: 0, col: 1, status: 'locked' },
      { id: 'm3', name: '召唤术', icon: '🌀', row: 1, col: 0, status: 'locked' },
      { id: 'm4', name: '禁术研究', icon: '📜', row: 1, col: 1, status: 'locked' },
    ],
  },
]

const categories = ref(techCategories)

const selected = ref<any>(null)

function onClick(node: any) {
  if (node.status === 'done') return

  selected.value = node

  // 模拟直接升级
  startUpgrade(node)
}

function startUpgrade(node: any) {
  node.status = 'upgrading'
  node.remaining = 5

  const t = setInterval(() => {
    node.remaining--

    if (node.remaining <= 0) {
      clearInterval(t)
      node.status = 'done'
    }
  }, 1000)
}
</script>

<style scoped>
/* 外层纵向滚动 */
.board::-webkit-scrollbar {
  display: none;
}
.board {
  scrollbar-width: none; /* Firefox */

  height: 100vh; /* 全屏高度 */
  overflow-y: auto;
  overflow-x: hidden;
  background: #f6f6f6;
  box-sizing: border-box;

  /* 滚动平滑体验 */
  -webkit-overflow-scrolling: touch;
}

/* 卡片间距变纵向堆叠 */
.scroll {
  display: flex;
  flex-direction: column; /* 改为纵向 */
  gap: 12px; /* 卡片间距 */
  padding: 12px;
}

/* 卡片宽度撑满容器 */
.category-card {
  width: calc(100% - 34px); /* 充满父容器 */
  margin: 0 auto; /* 居中 */

  background: #fff;
  border-radius: 16px;

  padding: 14px;

  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
}

/* 卡片头 */
.card-header {
  margin-bottom: 10px;
}

.title {
  font-size: 16px;
  font-weight: 700;
}

.desc {
  font-size: 12px;
  color: #888;
}

/* 科技网格（核心） */
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

/* 节点样式 */
.node {
  position: relative;

  height: 90px;

  background: #fafafa;

  border: 1px solid #eee;
  border-radius: 12px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  transition: 0.15s;
}

.node.done {
  border-color: #22c55e;
  background: #f3fff5;
}

.node.locked {
  opacity: 0.5;
}

.icon {
  font-size: 20px;
}

.name {
  font-size: 11px;
  color: #666;
  margin-top: 4px;
}

/* 升级遮罩 */
.mask {
  position: absolute;
  inset: 0;

  background: rgba(0, 0, 0, 0.6);

  color: #fff;
  font-size: 12px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 12px;
}
</style>
