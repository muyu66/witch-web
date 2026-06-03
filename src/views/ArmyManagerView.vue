<template>
  <div class="page">
    <!-- 创建队伍 -->
    <van-button type="primary" block @click="createSquad"> + 创建队伍 </van-button>

    <!-- 队伍列表 -->
    <div class="squad-list">
      <div class="squad" v-for="squad in squads" :key="squad.id">
        <!-- header -->
        <div class="squad-header">
          <input v-model="squad.name" class="name" />

          <div>
            <van-button
              size="small"
              plain
              type="danger"
              @click="deleteSquad(squad.id)"
              style="margin-right: 10px"
              >解散</van-button
            >
            <van-button size="small" plain type="primary" @click="openAdd(squad)">编制</van-button>
          </div>
        </div>

        <!-- unit grid -->
        <div class="unit-grid">
          <div class="unit-card" v-for="u in squad.units" :key="u.id" @click="openEdit(u, squad)">
            <div class="icon">
              {{ unitCatalog[u.type].icon }}
            </div>

            <div class="label">
              {{ unitCatalog[u.type].name }}
            </div>

            <div class="count">×{{ u.count }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 编辑弹框 -->
    <van-popup v-model:show="showPopup" position="bottom" round>
      <div class="editor">
        <div class="editor-content">
          <!-- 主体选择 -->
          <div class="section">
            <div class="title">选择主体</div>

            <div class="grid">
              <div
                class="type"
                v-for="(v, k) in unitCatalog"
                :key="k"
                :class="{ active: form.type === k }"
                @click="form.type = k"
              >
                <div class="icon">{{ v.icon }}</div>
                <div>{{ v.name }}</div>
              </div>
            </div>
          </div>

          <!-- 配件（多选） -->
          <div class="section" v-if="form.type">
            <div class="title">选择配件（可多选）</div>

            <div class="grid">
              <div
                class="type"
                v-for="e in unitCatalog[form.type].equipment"
                :key="e.id"
                :class="{ active: form.equipments.includes(e.id) }"
                @click="toggleEquip(e.id)"
              >
                <div>{{ e.icon }}</div>
                <div>{{ e.name }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 占位符 -->
        <div class="section" />

        <!-- 数量 -->
        <div class="section">
          <div class="title">数量</div>
          <van-stepper v-model="form.count" />
        </div>

        <!-- 按钮行（你要求的同一行） -->
        <div class="btn-row">
          <van-button block v-if="editingUnit" type="danger" @click="deleteUnit"> 删除 </van-button>
          <van-button block type="primary" @click="saveUnit"> 确认 </van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

/* =========================
   单位库
========================= */
const unitCatalog: any = {
  soldier: {
    name: '士兵',
    icon: '🪖',
    equipment: [
      { id: 'gun', name: '步枪', icon: '🔫' },
      { id: 'sword', name: '长剑', icon: '🗡️' },
      { id: 'armor', name: '铁甲', icon: '🛡️' },
    ],
  },

  tank: {
    name: '坦克',
    icon: '🚜',
    equipment: [
      { id: 'fuel', name: '燃料', icon: '⛽' },
      { id: 'operator', name: '操作员', icon: '👤' },
    ],
  },

  plane: {
    name: '飞机',
    icon: '✈️',
    equipment: [
      { id: 'pilot', name: '飞行员', icon: '🧑‍✈️' },
      { id: 'missile', name: '导弹', icon: '🚀' },
    ],
  },

  witch: {
    name: '女巫',
    icon: '🧙',
    equipment: [
      { id: 'fire', name: '火焰', icon: '🔥' },
      { id: 'staff', name: '法杖', icon: '🪄' },
      { id: 'rpg', name: '火箭炮', icon: '💣' },
    ],
  },
}

/* =========================
   数据
========================= */
const squads = ref<any[]>([])

/* =========================
   弹框状态
========================= */
const showPopup = ref(false)
const currentSquad = ref<any>(null)
const editingUnit = ref<any>(null)

/* form */
const form = ref<any>({
  type: '',
  equipments: [],
  count: 100,
})

/* =========================
   创建队伍
========================= */
function createSquad() {
  squads.value.push({
    id: Date.now().toString(),
    name: '第一军',
    units: [],
  })
}

function deleteSquad(id: string) {
  squads.value = squads.value.filter((s) => s.id !== id)
}

/* =========================
   打开新增
========================= */
function openAdd(squad: any) {
  currentSquad.value = squad
  editingUnit.value = null

  form.value = {
    type: 'soldier',
    equipments: [],
    count: 100,
  }

  showPopup.value = true
}

/* =========================
   打开编辑
========================= */
function openEdit(unit: any, squad: any) {
  currentSquad.value = squad
  editingUnit.value = unit

  form.value = {
    type: unit.type,
    equipments: [...unit.equipments],
    count: unit.count,
  }

  showPopup.value = true
}

/* =========================
   配件多选
========================= */
function toggleEquip(id: string) {
  const arr = form.value.equipments
  const i = arr.indexOf(id)

  if (i > -1) arr.splice(i, 1)
  else arr.push(id)
}

/* =========================
   保存
========================= */
function saveUnit() {
  if (!currentSquad.value) return

  if (editingUnit.value) {
    editingUnit.value.type = form.value.type
    editingUnit.value.equipments = [...form.value.equipments]
    editingUnit.value.count = form.value.count
  } else {
    currentSquad.value.units.push({
      id: Date.now().toString(),
      type: form.value.type,
      equipments: [...form.value.equipments],
      count: form.value.count,
    })
  }

  showPopup.value = false
}

/* =========================
   删除单卡片
========================= */
function deleteUnit() {
  if (!currentSquad.value || !editingUnit.value) return

  currentSquad.value.units = currentSquad.value.units.filter(
    (u: any) => u.id !== editingUnit.value.id,
  )

  showPopup.value = false
}
</script>

<style scoped>
.page {
  padding: 12px;
  background: #f6f6f6;
  min-height: 100vh;
}

.squad-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 12px;
}

.squad {
  background: #fff;
  border-radius: 14px;
  padding: 12px;
}

.squad-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.name {
  font-weight: 600;
  font-size: 18px;
  border: none;
  background: transparent;
}

/* 4列卡片 */
.unit-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.unit-card {
  aspect-ratio: 1;
  background: #f7f7f7;
  border-radius: 10px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.icon {
  font-size: 20px;
}

.label {
  font-size: 12px;
}

.count {
  font-size: 11px;
  color: #888;
}

.section {
  margin-bottom: 12px;
}

.title {
  font-weight: 600;
  margin-bottom: 6px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.type {
  background: #f7f7f7;
  padding: 10px;
  border-radius: 10px;
  text-align: center;
}

.type.active {
  background: #eafff0;
  border: 1px solid #22c55e;
}

.editor {
  display: flex;
  flex-direction: column;
  max-height: 60vh; /* 弹框最大高度 */
  padding: 12px;
  margin: 12px 0;
}

.editor-content {
  overflow-y: auto;
  padding-right: 6px; /* 给滚动条留点空间 */
  flex: 1;

  /* 隐藏滚动条 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 10+ */
}

.btn-row {
  display: flex;
  gap: 10px;
  padding-top: 8px;
  background: #fff;
  flex-shrink: 0; /* 保持底部固定 */
}
</style>
