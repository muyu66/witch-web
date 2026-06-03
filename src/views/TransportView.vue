<template>
  <div class="page">
    <div class="hero">
      <div class="hero-top">
        <div>
          <div class="page-title">商队管理</div>
          <div class="page-subtitle">管理自有商队与可雇佣的民间商队</div>
        </div>

        <van-button type="primary" class="create-btn" @click="openCreate"> + 创建商队 </van-button>
      </div>

      <div class="stats">
        <div class="stat-card">
          <div class="stat-num">{{ myCaravans.length }}</div>
          <div class="stat-label">我的商队</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ hiredCount }}</div>
          <div class="stat-label">已雇佣</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ availableNpcCount }}</div>
          <div class="stat-label">可雇佣</div>
        </div>
      </div>
    </div>

    <van-tabs v-model:active="activeTab" animated>
      <van-tab title="我的商队">
        <div class="section-wrap">
          <div v-if="myCaravans.length === 0" class="empty-state">
            暂无商队，点击上方“创建商队”开始配置。
          </div>

          <div class="caravan-card" v-for="caravan in myCaravans" :key="caravan.id">
            <div class="caravan-head">
              <div class="caravan-name-wrap">
                <div class="caravan-name">{{ caravan.name }}</div>
                <div class="caravan-tags">
                  <van-tag v-if="caravan.source === 'player'" type="primary" plain> 自有 </van-tag>
                  <van-tag v-else type="warning" plain> 雇佣中 </van-tag>
                  <van-tag :type="statusTagType(caravan.status)" plain>
                    {{ statusText(caravan.status) }}
                  </van-tag>
                </div>
              </div>

              <div class="caravan-actions">
                <van-button
                  v-if="caravan.source === 'player'"
                  size="mini"
                  @click="openEdit(caravan)"
                >
                  编辑
                </van-button>

                <van-button
                  v-if="caravan.source === 'player'"
                  size="mini"
                  type="danger"
                  @click="deletePlayerCaravan(caravan.id)"
                >
                  删除
                </van-button>

                <van-button v-else size="mini" type="warning" @click="releaseNpcCaravan(caravan)">
                  解雇
                </van-button>
              </div>
            </div>

            <div class="caravan-body">
              <div class="meta-line">
                <span class="meta-label">载具容量</span>
                <span class="meta-value">{{ caravan.capacity }}</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">载具构成</span>
                <span class="meta-value">{{ formatVehicles(caravan.vehicles) }}</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">绑定订单</span>
                <span class="meta-value">{{ caravan.boundOrders }} 个</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">运输速度</span>
                <span class="meta-value">{{ caravan.speedText }}</span>
              </div>
            </div>
          </div>
        </div>
      </van-tab>

      <van-tab title="民间商队">
        <div class="section-wrap">
          <div v-if="availableNpcCount === 0" class="empty-state">当前没有可雇佣的民间商队。</div>

          <div class="caravan-card npc" v-for="caravan in npcCaravans" :key="caravan.id">
            <div class="caravan-head">
              <div class="caravan-name-wrap">
                <div class="caravan-name">{{ caravan.name }}</div>
                <div class="caravan-tags">
                  <van-tag type="success" plain> 民间 </van-tag>
                  <van-tag v-if="caravan.available" type="primary" plain> 可雇佣 </van-tag>
                  <van-tag v-else type="default" plain> 已雇佣 </van-tag>
                </div>
              </div>

              <van-button
                size="mini"
                type="primary"
                :disabled="!caravan.available"
                @click="hireNpcCaravan(caravan)"
              >
                {{ caravan.available ? '雇佣' : '已雇佣' }}
              </van-button>
            </div>

            <div class="caravan-body">
              <div class="meta-line">
                <span class="meta-label">固定载具</span>
                <span class="meta-value">{{ formatVehicles(caravan.vehicles) }}</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">可承载量</span>
                <span class="meta-value">{{ caravan.capacity }}</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">雇佣费用</span>
                <span class="meta-value">{{ caravan.hireCost }} 金币</span>
              </div>

              <div class="meta-line">
                <span class="meta-label">运输速度</span>
                <span class="meta-value">{{ caravan.speedText }}</span>
              </div>
            </div>
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <van-popup v-model:show="showEditor" position="bottom" round :style="{ maxHeight: '84vh' }">
      <div class="editor">
        <div class="editor-header">
          <div class="editor-title">{{ editingIndex > -1 ? '编辑商队' : '创建商队' }}</div>
          <div class="editor-subtitle">玩家自有商队可以自由配置载具</div>
        </div>

        <div class="editor-scroll">
          <div class="section">
            <div class="section-title">商队名称</div>
            <van-field
              v-model="form.name"
              placeholder="请输入商队名称"
              input-align="left"
              maxlength="20"
              show-word-limit
            />
          </div>

          <div class="section">
            <div class="section-title">选择载具与数量</div>

            <div class="vehicle-grid">
              <div
                class="vehicle-card"
                v-for="vehicle in vehicleCatalog"
                :key="vehicle.id"
                :class="{ active: (form.vehicles[vehicle.id] || 0) > 0 }"
              >
                <div class="vehicle-icon">{{ vehicle.icon }}</div>
                <div class="vehicle-name">{{ vehicle.name }}</div>
                <div class="vehicle-capacity">容量 +{{ vehicle.capacity }}</div>

                <div class="vehicle-stepper">
                  <van-stepper v-model="form.vehicles[vehicle.id]" min="0" max="99" integer />
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">预估总容量</div>
            <div class="capacity-box">
              {{ previewCapacity }}
            </div>
          </div>
        </div>

        <div class="btn-row">
          <van-button type="primary" block @click="saveCaravan"> 确认 </van-button>

          <van-button v-if="editingIndex > -1" type="danger" block @click="deleteCurrentCaravan">
            删除
          </van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

type CaravanStatus = 'idle' | 'outbound' | 'returning' | 'loading'
type CaravanSource = 'player' | 'npc'

interface VehicleCatalogItem {
  id: string
  name: string
  icon: string
  capacity: number
  speedScore: number
}

interface VehicleEntry {
  id: string
  count: number
}

interface Caravan {
  id: string
  name: string
  source: CaravanSource
  status: CaravanStatus
  vehicles: VehicleEntry[]
  capacity: number
  speedText: string
  boundOrders: number
  available?: boolean
  hireCost?: number
  originId?: string
}

const activeTab = ref(0)
const showEditor = ref(false)
const editingIndex = ref(-1)

const vehicleCatalog: VehicleCatalogItem[] = [
  { id: 'horse_cart', name: '马车', icon: '🐴', capacity: 80, speedScore: 3 },
  { id: 'cargo_wagon', name: '货车', icon: '🚚', capacity: 180, speedScore: 2 },
  { id: 'supply_cart', name: '补给车', icon: '🛒', capacity: 120, speedScore: 3 },
  { id: 'heavy_wagon', name: '重载货车', icon: '🚛', capacity: 260, speedScore: 1 },
]

const npcCaravans = ref<Caravan[]>([
  {
    id: 'npc_1',
    name: '北港散商队',
    source: 'npc',
    status: 'idle',
    vehicles: [
      { id: 'horse_cart', count: 2 },
      { id: 'cargo_wagon', count: 1 },
    ],
    capacity: 340,
    speedText: '普通',
    boundOrders: 0,
    available: true,
    hireCost: 260,
  },
  {
    id: 'npc_2',
    name: '灰谷远行队',
    source: 'npc',
    status: 'idle',
    vehicles: [
      { id: 'supply_cart', count: 2 },
      { id: 'horse_cart', count: 1 },
    ],
    capacity: 280,
    speedText: '较快',
    boundOrders: 0,
    available: true,
    hireCost: 320,
  },
  {
    id: 'npc_3',
    name: '落日长途商队',
    source: 'npc',
    status: 'idle',
    vehicles: [
      { id: 'heavy_wagon', count: 1 },
      { id: 'cargo_wagon', count: 1 },
    ],
    capacity: 440,
    speedText: '较慢',
    boundOrders: 0,
    available: true,
    hireCost: 420,
  },
])

const myCaravans = ref<Caravan[]>([
  {
    id: 'player_1',
    name: '第一商队',
    source: 'player',
    status: 'idle',
    vehicles: [
      { id: 'horse_cart', count: 2 },
      { id: 'supply_cart', count: 1 },
    ],
    capacity: 280,
    speedText: '较快',
    boundOrders: 1,
  },
])

const form = reactive<{
  name: string
  vehicles: Record<string, number>
}>({
  name: '',
  vehicles: {},
})

const previewCapacity = computed(() => {
  return vehicleCatalog.reduce((sum, vehicle) => {
    const count = Number(form.vehicles[vehicle.id] || 0)
    return sum + count * vehicle.capacity
  }, 0)
})

const hiredCount = computed(() => myCaravans.value.filter((v) => v.source === 'npc').length)
const availableNpcCount = computed(() => npcCaravans.value.filter((v) => v.available).length)

function createEmptyVehicleMap() {
  const map: Record<string, number> = {}
  vehicleCatalog.forEach((item) => {
    map[item.id] = 0
  })
  return map
}

function openCreate() {
  editingIndex.value = -1
  form.name = '新商队'
  form.vehicles = createEmptyVehicleMap()
  showEditor.value = true
}

function openEdit(caravan: Caravan) {
  if (caravan.source !== 'player') return

  editingIndex.value = myCaravans.value.findIndex((v) => v.id === caravan.id)
  form.name = caravan.name
  form.vehicles = createEmptyVehicleMap()

  caravan.vehicles.forEach((v) => {
    form.vehicles[v.id] = v.count
  })

  showEditor.value = true
}

function deletePlayerCaravan(id: string) {
  myCaravans.value = myCaravans.value.filter((v) => v.id !== id)
}

function deleteCurrentCaravan() {
  if (editingIndex.value < 0) return
  const target = myCaravans.value[editingIndex.value]
  if (!target || target.source !== 'player') return

  myCaravans.value.splice(editingIndex.value, 1)
  showEditor.value = false
}

function saveCaravan() {
  const vehicles = vehicleCatalog
    .map((v) => ({
      id: v.id,
      count: Number(form.vehicles[v.id] || 0),
    }))
    .filter((v) => v.count > 0)

  const capacity = vehicles.reduce((sum, item) => {
    const meta = vehicleCatalog.find((v) => v.id === item.id)
    return sum + (meta ? meta.capacity * item.count : 0)
  }, 0)

  const speedText = resolveSpeedText(vehicles)

  if (editingIndex.value > -1) {
    const target = myCaravans.value[editingIndex.value]
    if (!target || target.source !== 'player') return

    target.name = form.name.trim() || '未命名商队'
    target.vehicles = vehicles
    target.capacity = capacity
    target.speedText = speedText
  } else {
    myCaravans.value.push({
      id: `player_${Date.now()}`,
      name: form.name.trim() || '未命名商队',
      source: 'player',
      status: 'idle',
      vehicles,
      capacity,
      speedText,
      boundOrders: 0,
    })
  }

  showEditor.value = false
}

function hireNpcCaravan(caravan: Caravan) {
  if (!caravan.available) return

  caravan.available = false

  myCaravans.value.push({
    id: `hired_${caravan.id}_${Date.now()}`,
    name: caravan.name,
    source: 'npc',
    status: 'idle',
    vehicles: caravan.vehicles.map((v) => ({ ...v })),
    capacity: caravan.capacity,
    speedText: caravan.speedText,
    boundOrders: 0,
    originId: caravan.id,
  })
}

function releaseNpcCaravan(caravan: Caravan) {
  if (caravan.source !== 'npc' || !caravan.originId) return

  const origin = npcCaravans.value.find((v) => v.id === caravan.originId)
  if (origin) origin.available = true

  myCaravans.value = myCaravans.value.filter((v) => v.id !== caravan.id)
}

function resolveSpeedText(vehicles: VehicleEntry[]) {
  if (!vehicles.length) return '无'

  let total = 0
  let weight = 0

  for (const entry of vehicles) {
    const meta = vehicleCatalog.find((v) => v.id === entry.id)
    if (!meta) continue
    total += meta.speedScore * entry.count
    weight += entry.count
  }

  if (weight === 0) return '无'
  const avg = total / weight

  if (avg >= 2.8) return '较快'
  if (avg >= 2.0) return '普通'
  return '较慢'
}

function formatVehicles(entries: VehicleEntry[]) {
  if (!entries.length) return '无'

  return entries
    .map((item) => {
      const meta = vehicleCatalog.find((v) => v.id === item.id)
      return meta ? `${meta.name}×${item.count}` : ''
    })
    .filter(Boolean)
    .join(' / ')
}

function statusText(status: CaravanStatus) {
  if (status === 'idle') return '空闲'
  if (status === 'outbound') return '出发'
  if (status === 'returning') return '返程'
  return '装载中'
}

function statusTagType(status: CaravanStatus) {
  if (status === 'idle') return 'success'
  if (status === 'outbound') return 'primary'
  if (status === 'returning') return 'warning'
  return 'default'
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 14px;
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.92), transparent 32%),
    linear-gradient(180deg, #f7f8fb 0%, #f4f6fa 100%);
  box-sizing: border-box;
}

.hero {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(227, 232, 240, 0.9);
  border-radius: 18px;
  padding: 14px;
  box-shadow:
    0 10px 30px rgba(26, 39, 72, 0.06),
    0 1px 0 rgba(255, 255, 255, 0.8) inset;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.page-title {
  font-size: 22px;
  font-weight: 800;
  color: #1f2937;
}

.page-subtitle {
  margin-top: 4px;
  font-size: 12px;
  color: #7b8794;
}

.create-btn {
  border-radius: 12px;
  font-weight: 700;
  box-shadow: 0 10px 22px rgba(61, 116, 234, 0.16);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 14px;
}

.stat-card {
  background: linear-gradient(180deg, #fbfcfe 0%, #f5f8fc 100%);
  border: 1px solid #e7edf5;
  border-radius: 14px;
  padding: 12px 8px;
  text-align: center;
}

.stat-num {
  font-size: 22px;
  font-weight: 800;
  color: #111827;
  line-height: 1;
}

.stat-label {
  margin-top: 4px;
  font-size: 11px;
  color: #7b8794;
}

.section-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 0 8px;
}

.empty-state {
  margin: 12px 0;
  padding: 16px;
  text-align: center;
  font-size: 13px;
  color: #7b8794;
  background: rgba(255, 255, 255, 0.92);
  border: 1px dashed #d9e1ea;
  border-radius: 14px;
}

.caravan-card {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(227, 232, 240, 0.9);
  border-radius: 18px;
  padding: 14px;
  box-shadow:
    0 10px 24px rgba(26, 39, 72, 0.06),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
}

.caravan-card.npc {
  border-color: #edf1f6;
}

.caravan-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.caravan-name-wrap {
  min-width: 0;
  flex: 1;
}

.caravan-name {
  font-size: 16px;
  font-weight: 800;
  color: #1f2937;
}

.caravan-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.caravan-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
  align-items: center;
}

.caravan-body {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #eef2f7;
}

.meta-line {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
}

.meta-label {
  font-size: 12px;
  color: #7b8794;
}

.meta-value {
  font-size: 12px;
  font-weight: 600;
  color: #334155;
  text-align: right;
}

.editor {
  display: flex;
  flex-direction: column;
  max-height: 84vh;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbfd 100%);
  padding: 14px 14px 16px;
}

.editor-header {
  padding-bottom: 10px;
}

.editor-title {
  font-size: 18px;
  font-weight: 800;
  color: #1f2937;
}

.editor-subtitle {
  margin-top: 4px;
  font-size: 12px;
  color: #7b8794;
}

.editor-scroll {
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.editor-scroll::-webkit-scrollbar {
  display: none;
}

.section {
  margin-bottom: 14px;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 10px;
}

.vehicle-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.vehicle-card {
  background: #f7f9fc;
  border: 1px solid #e5ebf2;
  border-radius: 14px;
  padding: 12px 10px 10px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(26, 39, 72, 0.04);
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    background 0.16s ease,
    box-shadow 0.16s ease;
}

.vehicle-card.active {
  background: linear-gradient(180deg, #eefaf2 0%, #e5f7ea 100%);
  border-color: #8fd6a7;
  box-shadow:
    0 8px 18px rgba(34, 197, 94, 0.12),
    0 0 0 1px rgba(34, 197, 94, 0.08) inset;
}

.vehicle-icon {
  font-size: 22px;
  line-height: 1;
}

.vehicle-name {
  margin-top: 6px;
  font-size: 12px;
  font-weight: 700;
  color: #334155;
}

.vehicle-capacity {
  margin-top: 2px;
  font-size: 10px;
  color: #7b8794;
}

.vehicle-stepper {
  margin-top: 10px;
}

.capacity-box {
  padding: 12px 14px;
  border-radius: 14px;
  background: linear-gradient(180deg, #fbfcfe 0%, #f4f7fb 100%);
  border: 1px solid #e7edf5;
  color: #1f2937;
  font-weight: 800;
  font-size: 18px;
  text-align: center;
}

.btn-row {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.btn-row :deep(.van-button) {
  flex: 1;
  height: 42px;
  border-radius: 12px;
  font-weight: 700;
  box-shadow: 0 8px 16px rgba(26, 39, 72, 0.08);
}

:deep(.van-button--primary) {
  background: linear-gradient(180deg, #4f8cff 0%, #3d74ea 100%);
  border: none;
}

:deep(.van-button--danger) {
  background: linear-gradient(180deg, #ff6b6b 0%, #ea4d4d 100%);
  border: none;
}

:deep(.van-button--warning) {
  background: linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%);
  border: none;
  color: #fff;
}

:deep(.van-popup--bottom) {
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  overflow: hidden;
}

:deep(.van-tabs__nav) {
  background: transparent;
}

:deep(.van-tabs__line) {
  border-radius: 999px;
}
</style>
