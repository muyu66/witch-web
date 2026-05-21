<template>
  <van-row align="center" style="background: #eeeeee; height: 120px; margin-bottom: 8px">
    <van-col span="6" offset="2">
      <van-image :src="book" />
    </van-col>
    <van-col span="16">
      <van-row>
        <van-col span="20" class="title" @click="chat">政策</van-col>
      </van-row>
    </van-col>
  </van-row>
  <van-cell-group title="制度">
    <van-dropdown-menu>
      <van-dropdown-item v-model="value1" :options="optionBase" />
      <van-dropdown-item v-model="value2" :options="optionTrade" />
      <van-dropdown-item v-model="value3" :options="optionPower" />
    </van-dropdown-menu>
  </van-cell-group>
  <van-cell-group title="法典">
    <van-dropdown-menu>
      <van-dropdown-item title="阶层" ref="itemRef">
        <van-cell center title="贵族特权">
          <template #right-icon>
            <van-switch v-model="switch1" />
          </template>
        </van-cell>
        <van-cell center title="压迫女巫">
          <template #right-icon>
            <van-switch v-model="switch2" />
          </template>
        </van-cell>
        <van-cell center title="允许奴隶">
          <template #right-icon>
            <van-switch v-model="switch2" />
          </template>
        </van-cell>
      </van-dropdown-item>
      <van-dropdown-item title="社会" ref="itemRef">
        <van-cell center title="全民教育">
          <template #right-icon>
            <van-switch v-model="switch2" />
          </template>
        </van-cell>
        <van-cell center title="全民医疗">
          <template #right-icon>
            <van-switch v-model="switch2" />
          </template>
        </van-cell>
      </van-dropdown-item>
      <van-dropdown-item title="教会" ref="itemRef">
        <van-cell center title="允许信仰">
          <template #right-icon>
            <van-switch v-model="switch2" />
          </template>
        </van-cell>
      </van-dropdown-item>
    </van-dropdown-menu>
  </van-cell-group>
  <van-cell-group title="治安">
    <van-dropdown-menu>
      <van-dropdown-item v-model="value1" :options="optionSecurity" />
    </van-dropdown-menu>
  </van-cell-group>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const book = new URL('@/assets/icons/book.png', import.meta.url).href

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)

const switch1 = ref(false)
const switch2 = ref(false)

const optionBase = [
  { text: '私有制', value: 0 },
  { text: '公有制', value: 1 },
  { text: '混合所有制', value: 2 },
]
const optionTrade = [
  { text: '自由贸易', value: 0 },
  { text: '封禁贸易', value: 1 },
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

const chat = () => {
  router.push('/chat')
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
</style>
