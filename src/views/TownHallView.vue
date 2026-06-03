<template>
  <div class="page">
    <!-- 顶部：国家控制台 -->
    <div class="header">
      <img :src="book" />
      <div class="text">
        <div class="title">王国政策中枢</div>
        <div class="sub">国家治理 · 实时决策系统</div>
      </div>
    </div>

    <!-- ===== 制度模块 ===== -->
    <div class="panel">
      <div class="panel-title">制度体系</div>

      <div class="block">
        <div class="block-title">所有制结构</div>
        <div class="options">
          <div
            v-for="i in optionBase"
            :key="i.value"
            class="option"
            :class="{ active: value1 === i.value }"
            @click="value1 = i.value"
          >
            {{ i.text }}
          </div>
        </div>
      </div>

      <div class="block">
        <div class="block-title">贸易制度</div>
        <div class="options">
          <div
            v-for="i in optionTrade"
            :key="i.value"
            class="option"
            :class="{ active: value2 === i.value }"
            @click="value2 = i.value"
          >
            {{ i.text }}
          </div>
        </div>
      </div>

      <div class="block">
        <div class="block-title">权力结构</div>
        <div class="options">
          <div
            v-for="i in optionPower"
            :key="i.value"
            class="option"
            :class="{ active: value3 === i.value }"
            @click="value3 = i.value"
          >
            {{ i.text }}
          </div>
        </div>
      </div>
    </div>

    <!-- ===== 法典模块 ===== -->
    <div class="panel">
      <div class="panel-title">法典系统</div>

      <div class="group">
        <div class="group-title">阶层法案</div>

        <div class="grid">
          <div class="toggle" :class="{ on: switch1 }" @click="switch1 = !switch1">贵族特权</div>
          <div class="toggle" :class="{ on: switch2 }" @click="switch2 = !switch2">压制女巫</div>
          <div class="toggle" :class="{ on: switch3 }" @click="switch3 = !switch3">奴隶制度</div>
        </div>
      </div>

      <div class="group">
        <div class="group-title">社会法案</div>

        <div class="grid">
          <div class="toggle" :class="{ on: switch4 }" @click="switch4 = !switch4">全民教育</div>
          <div class="toggle" :class="{ on: switch5 }" @click="switch5 = !switch5">全民医疗</div>
        </div>
      </div>

      <div class="group">
        <div class="group-title">宗教法案</div>

        <div class="toggle full" :class="{ on: switch6 }" @click="switch6 = !switch6">信仰自由</div>
      </div>
    </div>

    <!-- ===== 治安模块 ===== -->
    <div class="panel">
      <div class="panel-title">治安系统</div>

      <div class="options">
        <div
          v-for="i in optionSecurity"
          :key="i.value"
          class="option wide"
          :class="{ active: value4 === i.value }"
          @click="value4 = i.value"
        >
          {{ i.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const book = new URL('@/assets/icons/book.png', import.meta.url).href

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
const value4 = ref(0)

const switch1 = ref(false)
const switch2 = ref(false)
const switch3 = ref(false)
const switch4 = ref(false)
const switch5 = ref(false)
const switch6 = ref(false)

const optionBase = [
  { text: '私有制', value: 0 },
  { text: '公有制', value: 1 },
  { text: '混合制', value: 2 },
]

const optionTrade = [
  { text: '自由贸易', value: 0 },
  { text: '限制贸易', value: 1 },
]

const optionPower = [
  { text: '教会统治', value: 0 },
  { text: '贵族统治', value: 1 },
  { text: '君主制', value: 2 },
]

const optionSecurity = [
  { text: '巡逻队', value: 0 },
  { text: '职业警察', value: 1 },
]
</script>

<style scoped>
.page {
  padding: 12px;
  background: #f4f6f8;
  min-height: 100vh;
}

/* ===== 顶部 ===== */
.header {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  padding: 14px;
  border-radius: 18px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  margin-bottom: 12px;
}

.header img {
  width: 44px;
  height: 44px;
}

.title {
  font-size: 18px;
  font-weight: 800;
}

.sub {
  font-size: 12px;
  color: #94a3b8;
}

/* ===== 面板 ===== */
.panel {
  background: #fff;
  border-radius: 18px;
  padding: 14px;
  margin-bottom: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.panel-title {
  font-size: 15px;
  font-weight: 800;
  margin-bottom: 12px;
  color: #1f2937;
}

/* ===== block结构（关键） ===== */
.block {
  margin-bottom: 14px;
}

.block-title {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 6px;
}

/* ===== options（核心按钮层） ===== */
.options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.option {
  background: #f8fafc;
  padding: 10px;
  border-radius: 12px;
  text-align: center;
  font-size: 13px;
  color: #334155;
  border: 1px solid transparent;
  transition: 0.15s;
}

.option.active {
  background: #eafff3;
  border-color: #22c55e;
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.15);
}

/* 宽按钮 */
.wide {
  grid-column: span 3;
}

/* ===== 法典 toggle ===== */
.group {
  margin-bottom: 14px;
}

.group-title {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 6px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.toggle {
  background: #f8fafc;
  padding: 10px;
  border-radius: 12px;
  text-align: center;
  font-size: 13px;
  color: #334155;
  transition: 0.15s;
}

.toggle.on {
  background: #fff7ed;
  border: 1px solid #f97316;
  color: #c2410c;
}

.full {
  grid-column: span 3;
}
</style>
