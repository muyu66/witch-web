<template>
  <div class="page">
    <!-- 顶部统计 -->
    <div class="overview">
      <div class="stat">
        <div class="num">{{ totalFactories }}</div>
        <div class="label">工厂总数</div>
      </div>
      <div class="stat">
        <div class="num">{{ runningOrders }}</div>
        <div class="label">运行订单</div>
      </div>
      <div class="stat">
        <div class="num">{{ idleFactories }}</div>
        <div class="label">空闲工厂</div>
      </div>
    </div>

    <van-tabs v-model:active="tab">
      <!-- 工厂列表 -->
      <van-tab title="工厂">
        <div v-for="factory in factories" :key="factory.id" class="factory-card">
          <div class="factory-header">
            <div class="left">
              <span class="icon">{{ factory.icon }}</span>
              <div>
                <div class="name">{{ factory.name }}</div>
                <div class="sub">总数 {{ factory.total }}</div>
              </div>
            </div>
            <van-button size="small" type="primary" @click="openCreate(factory)"
              >创建订单</van-button
            >
          </div>
          <div class="usage">
            <div>空闲 {{ factory.total - factory.used }}</div>
            <div>占用 {{ factory.used }}</div>
          </div>
          <van-progress :percentage="Math.round((factory.used / factory.total) * 100)" />
        </div>
      </van-tab>

      <!-- 订单列表 -->
      <van-tab title="订单">
        <div v-for="order in orders" :key="order.id" class="order-card">
          <div class="order-title">{{ getProduct(order).icon }} {{ getProduct(order).name }}</div>
          <div class="order-row">工厂：{{ getFactory(order).name }} ×{{ order.factoryCount }}</div>
          <div class="order-row">数量：{{ order.amount }}</div>
          <div class="order-row">自动采购：{{ order.autoBuyCost }} 金币</div>
          <div class="status">{{ statusMap[order.status] }}</div>
          <div v-if="order.status === 'running'" class="remain">
            剩余：{{ formatTime(order.remainTime) }}
          </div>
          <div class="btns">
            <van-button size="small" @click="editOrder(order)">编辑</van-button>
            <van-button size="small" type="danger" @click="removeOrder(order)">取消</van-button>
          </div>
        </div>
      </van-tab>

      <!-- 生产队列 -->
      <van-tab title="队列">
        <div v-for="factory in factories" :key="factory.id" class="queue-card">
          <div class="queue-title">{{ factory.icon }} {{ factory.name }}</div>
          <div v-for="order in queue(factory.id)" :key="order.id" class="queue-item">
            {{ getProduct(order).name }} ×{{ order.amount }}
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 创建订单弹框 -->
    <van-popup v-model:show="showPopup" position="bottom" round :style="{ height: '80vh' }">
      <div class="editor">
        <div class="editor-title">创建生产订单</div>

        <!-- 产品选择 -->
        <div class="section" v-if="currentFactory">
          <div class="section-title">生产产品</div>
          <div class="product-grid">
            <div
              v-for="p in currentFactory.products"
              :key="p.id"
              class="product"
              :class="{ active: form.productId === p.id }"
              @click="form.productId = p.id"
            >
              <div class="icon">{{ p.icon }}</div>
              <div>{{ p.name }}</div>
            </div>
          </div>
        </div>

        <!-- 工厂数量 -->
        <div class="section">
          <div class="section-title">工厂数量</div>
          <van-stepper v-model="form.factoryCount" :max="availableFactory" />
        </div>

        <!-- 生产数量 -->
        <div class="section">
          <div class="section-title">生产数量</div>
          <van-stepper v-model="form.amount" />
        </div>

        <!-- 自动计算展示 -->
        <div class="preview" v-if="selectedProduct">
          <div class="preview-title">预计消耗</div>
          <div v-for="m in selectedProduct.materials" :key="m.name" class="material">
            {{ m.name }} × {{ m.amount * form.amount }}
          </div>
          <div class="cost">自动采购：{{ estimatedCost }} 金币</div>
        </div>

        <van-button block type="primary" @click="createOrder">确认生产</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

interface Product {
  id: string
  name: string
  icon: string
  duration: number
  materials: { name: string; amount: number }[]
}

interface Factory {
  id: string
  name: string
  icon: string
  total: number
  used: number
  products: Product[]
}

interface ProductionOrder {
  id: string
  factoryId: string
  productId: string
  factoryCount: number
  amount: number
  status: 'waiting' | 'running' | 'finished'
  remainTime: number
  autoBuyCost: number
}

const tab = ref(0)
const showPopup = ref(false)
const currentFactory = ref<Factory | null>(null)

const factories = ref<Factory[]>([
  {
    id: 'f1',
    name: '加工车间',
    icon: '🏭',
    total: 100,
    used: 20,
    products: [
      {
        id: 'p1',
        name: '齿轮',
        icon: '⚙️',
        duration: 3600,
        materials: [{ name: '铁锭', amount: 3 }],
      },
      {
        id: 'p2',
        name: '螺丝',
        icon: '🔩',
        duration: 1800,
        materials: [{ name: '铁锭', amount: 1 }],
      },
    ],
  },
  {
    id: 'f2',
    name: '皮革工厂',
    icon: '👜',
    total: 80,
    used: 30,
    products: [
      {
        id: 'p3',
        name: '皮革',
        icon: '🪡',
        duration: 2400,
        materials: [{ name: '皮革原料', amount: 2 }],
      },
    ],
  },
])

const orders = ref<ProductionOrder[]>([])

const form = reactive({
  factoryCount: 1,
  amount: 100,
  productId: '',
})

const selectedProduct = computed(() => {
  if (!currentFactory.value || !form.productId) return null
  return currentFactory.value.products.find((p) => p.id === form.productId)
})

const availableFactory = computed(() => {
  return currentFactory.value ? currentFactory.value.total - currentFactory.value.used : 0
})

const totalFactories = computed(() => factories.value.reduce((a, f) => a + f.total, 0))
const runningOrders = computed(() => orders.value.filter((o) => o.status === 'running').length)
const idleFactories = computed(() => factories.value.reduce((a, f) => a + (f.total - f.used), 0))

function openCreate(factory: Factory) {
  currentFactory.value = factory
  form.factoryCount = 1
  form.amount = 100
  form.productId = factory.products[0].id
  showPopup.value = true
}

function getFactory(order: ProductionOrder) {
  return factories.value.find((f) => f.id === order.factoryId)!
}

function getProduct(order: ProductionOrder) {
  const f = getFactory(order)
  return f.products.find((p) => p.id === order.productId)!
}

const statusMap = {
  waiting: '等待原料',
  running: '生产中',
  finished: '完成',
}

function formatTime(sec: number) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const estimatedCost = computed(() => {
  if (!selectedProduct.value) return 0
  return selectedProduct.value.materials.reduce((sum, m) => sum + m.amount * form.amount * 10, 0)
})

function createOrder() {
  if (!currentFactory.value || !selectedProduct.value) return
  const order: ProductionOrder = {
    id: Date.now().toString(),
    factoryId: currentFactory.value.id,
    productId: selectedProduct.value.id,
    factoryCount: form.factoryCount,
    amount: form.amount,
    status: 'running',
    remainTime: selectedProduct.value.duration,
    autoBuyCost: estimatedCost.value,
  }
  currentFactory.value.used += form.factoryCount
  orders.value.push(order)
  showPopup.value = false
}

function removeOrder(order: ProductionOrder) {
  const f = getFactory(order)
  if (order.status === 'running') f.used -= order.factoryCount
  orders.value = orders.value.filter((o) => o.id !== order.id)
}

function queue(factoryId: string) {
  return orders.value.filter((o) => o.factoryId === factoryId)
}

function editOrder(order: ProductionOrder) {
  const f = getFactory(order)
  currentFactory.value = f
  form.factoryCount = order.factoryCount
  form.amount = order.amount
  form.productId = order.productId
  showPopup.value = true
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 12px;
  background: #f6f7fb;
}
.overview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 12px;
}
.stat {
  background: #fff;
  border-radius: 14px;
  padding: 14px;
  text-align: center;
}
.num {
  font-weight: 800;
  font-size: 20px;
  color: #1f2937;
}
.label {
  font-size: 12px;
  color: #7b8794;
  margin-top: 4px;
}
.factory-card,
.order-card,
.queue-card {
  background: #fff;
  border-radius: 16px;
  padding: 14px;
  margin: 12px 0;
}
.factory-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.factory-header .left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.factory-header .icon {
  font-size: 22px;
}
.usage {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 12px;
  color: #7b8794;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 6px;
}
.product {
  text-align: center;
  padding: 10px;
  border-radius: 12px;
  background: #f7f7f7;
  cursor: pointer;
}
.product.active {
  border: 2px solid #22c55e;
  background: #effff3;
}
.editor {
  padding: 14px;
  overflow: auto;
  max-height: 80vh;
  scrollbar-width: none;
}
.editor::-webkit-scrollbar {
  display: none;
}
.section {
  margin-bottom: 14px;
}
.section-title {
  font-weight: 700;
  color: #334155;
  margin-bottom: 8px;
  font-size: 13px;
}
.preview {
  margin-top: 14px;
  padding: 12px;
  border-radius: 12px;
  background: #f7f9fc;
}
.preview-title {
  font-weight: 700;
  color: #334155;
  margin-bottom: 6px;
}
.material {
  font-size: 12px;
  margin-bottom: 4px;
}
.cost {
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
}
.order-row {
  font-size: 12px;
  margin-top: 4px;
}
.status {
  font-weight: 600;
  color: #0daa0d;
  margin-top: 4px;
}
.remain {
  font-size: 12px;
  color: #7b8794;
  margin-top: 2px;
}
.btns {
  display: flex;
  gap: 6px;
  margin-top: 6px;
}
</style>
