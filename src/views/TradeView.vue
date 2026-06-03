<template>
  <div class="page">
    <!-- 顶部 -->
    <div class="header">
      <div class="title">贸易中心</div>

      <div class="overview">
        <div class="overview-card">
          <div class="num">{{ treaties.length }}</div>
          <div class="label">贸易协定</div>
        </div>

        <div class="overview-card">
          <div class="num">{{ requests.length }}</div>
          <div class="label">待审核</div>
        </div>

        <div class="overview-card">
          <div class="num">{{ recommendations.length }}</div>
          <div class="label">推荐伙伴</div>
        </div>
      </div>
    </div>

    <van-tabs v-model:active="activeTab" animated>
      <!-- 我的需求 -->
      <van-tab title="我的需求">
        <div class="card">
          <div class="section-title">出口物资</div>

          <div class="tag-list">
            <div v-for="item in exports" :key="item" class="tag">
              {{ item }}
            </div>
          </div>

          <div class="section-title">进口物资</div>

          <div class="tag-list">
            <div v-for="item in imports" :key="item" class="tag">
              {{ item }}
            </div>
          </div>

          <van-button block type="primary" @click="showDemandPopup = true">
            编辑贸易需求
          </van-button>
        </div>
      </van-tab>

      <!-- 推荐伙伴 -->
      <van-tab title="推荐伙伴">
        <div class="partner-card" v-for="item in recommendations" :key="item.id">
          <div class="partner-header">
            <div>
              <div class="partner-name">
                {{ item.name }}
              </div>

              <div class="match">匹配度 {{ item.match }}%</div>
            </div>

            <van-tag type="success"> 推荐 </van-tag>
          </div>

          <div class="goods">
            <div>
              <span class="goods-title"> 出口 </span>

              {{ item.exports.join('、') }}
            </div>

            <div>
              <span class="goods-title"> 进口 </span>

              {{ item.imports.join('、') }}
            </div>
          </div>

          <van-button size="small" type="primary" @click="sendTreaty(item)"> 发起协定 </van-button>
        </div>
      </van-tab>

      <!-- 协定申请 -->
      <van-tab title="协定申请">
        <div class="request-card" v-for="item in requests" :key="item.id">
          <div class="request-title">
            {{ item.name }}
          </div>

          <div class="request-desc">希望与你建立贸易协定</div>

          <div class="btn-row">
            <van-button size="small" type="success" @click="accept(item)"> 同意 </van-button>

            <van-button size="small" type="danger" @click="reject(item)"> 拒绝 </van-button>
          </div>
        </div>
      </van-tab>

      <!-- 我的协定 -->
      <van-tab title="我的协定">
        <div class="treaty-card" v-for="item in treaties" :key="item.id">
          <div class="partner-name">
            {{ item.name }}
          </div>

          <div class="goods">
            <div>
              我可进口：
              {{ item.imports.join('、') }}
            </div>

            <div>
              我可出口：
              {{ item.exports.join('、') }}
            </div>
          </div>

          <van-button size="small" type="danger"> 解除协定 </van-button>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 编辑需求 -->
    <van-popup v-model:show="showDemandPopup" position="bottom" round>
      <div class="popup">
        <div class="popup-title">编辑贸易需求</div>

        <div class="popup-section">
          <div class="section-title">出口</div>

          <van-checkbox-group v-model="exports">
            <van-checkbox v-for="g in goods" :key="g" :name="g">
              {{ g }}
            </van-checkbox>
          </van-checkbox-group>
        </div>

        <div class="popup-section">
          <div class="section-title">进口</div>

          <van-checkbox-group v-model="imports">
            <van-checkbox v-for="g in goods" :key="g" :name="g">
              {{ g }}
            </van-checkbox>
          </van-checkbox-group>
        </div>

        <van-button block type="primary" @click="showDemandPopup = false"> 保存 </van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref(0)

const showDemandPopup = ref(false)

const goods = ['粮食', '木材', '铁矿', '煤炭', '魔晶', '羊毛', '葡萄酒']

const exports = ref(['粮食', '木材'])

const imports = ref(['铁矿', '煤炭'])

const recommendations = ref([
  {
    id: 1,
    name: '西风王国',
    match: 95,
    exports: ['铁矿', '煤炭'],
    imports: ['粮食'],
  },
  {
    id: 2,
    name: '晨曦王国',
    match: 82,
    exports: ['魔晶'],
    imports: ['木材'],
  },
])

const requests = ref([
  {
    id: 1,
    name: '西风王国',
  },
])

const treaties = ref([
  {
    id: 1,
    name: '晨曦王国',
    imports: ['魔晶'],
    exports: ['粮食'],
  },
])

function sendTreaty(item: any) {
  console.log('申请协定', item)
}

function accept(item: any) {
  treaties.value.push({
    id: item.id,
    name: item.name,
    imports: ['铁矿'],
    exports: ['粮食'],
  })

  requests.value = requests.value.filter((v) => v.id !== item.id)
}

function reject(item: any) {
  requests.value = requests.value.filter((v) => v.id !== item.id)
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f6f7fb;
}

.header {
  padding: 16px;
}

.title {
  font-size: 24px;
  font-weight: 700;
}

.overview {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.overview-card {
  flex: 1;
  background: white;
  border-radius: 14px;
  padding: 12px;
  text-align: center;
}

.num {
  font-size: 22px;
  font-weight: 700;
}

.label {
  font-size: 12px;
  color: #888;
}

.card,
.partner-card,
.request-card,
.treaty-card {
  margin: 12px;
  background: white;
  border-radius: 14px;
  padding: 14px;
}

.section-title {
  font-weight: 700;
  margin-bottom: 10px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.tag {
  background: #eef4ff;
  color: #3b6ff6;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
}

.partner-header {
  display: flex;
  justify-content: space-between;
}

.partner-name {
  font-weight: 700;
}

.match {
  font-size: 12px;
  color: #22c55e;
}

.goods {
  margin: 10px 0;
  font-size: 13px;
  line-height: 1.8;
}

.goods-title {
  font-weight: 700;
}

.btn-row {
  display: flex;
  gap: 8px;
}

.popup {
  padding: 16px;
}

.popup-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
}

.popup-section {
  margin-bottom: 16px;
}
</style>
