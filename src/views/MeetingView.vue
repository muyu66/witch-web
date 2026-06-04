<template>
  <div class="battle-room">
    <!-- 背景 -->
    <van-image :src="background" class="background" fit="cover" />

    <!-- 顶栏 -->
    <div class="top-bar">
      <div class="title">
        战时会议
        <span>部署: 第一军</span>
      </div>
      <div class="countdown">就绪</div>
    </div>

    <!-- 主操作按钮 -->
    <div class="action-buttons">
      <div class="action-button" @click="goFrontline">
        <van-icon name="arrow-up" size="28" color="#fff" />
        <div class="btn-label">前往前线</div>
      </div>
      <div class="action-button" @click="hearReport">
        <van-icon name="info-o" size="28" color="#fff" />
        <div class="btn-label">听取战报</div>
      </div>
      <div class="action-button" @click="commandAttack">
        <van-icon name="fire-o" size="28" color="#fff" />
        <div class="btn-label">猛攻</div>
      </div>
      <div class="action-button" @click="commandRetreat">
        <van-icon name="close-o" size="28" color="#fff" />
        <div class="btn-label">撤退</div>
      </div>
    </div>

    <!-- 底部信息区 -->
    <div class="bottom-info">
      <div>xxx</div>
      <div>xxxxx</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const background = new URL('@/assets/images/meeting.jpg', import.meta.url).href

const router = useRouter()
const countdown = ref(60)

// 倒计时示例
onMounted(() => {
  const timer = setInterval(() => {
    if (countdown.value > 0) countdown.value--
    else clearInterval(timer)
  }, 1000)
})

// 按钮事件
const goFrontline = () => {
  router.push('/fight')
}
const hearReport = () => {
  console.log('查看战报')
}
const commandAttack = () => {
  console.log('下令: 猛攻')
}
const commandRetreat = () => {
  console.log('下令: 撤退')
}
</script>

<style scoped>
.battle-room {
  position: relative;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  font-family: 'PixelFont', sans-serif;
}

/* 背景图 */
.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

/* 顶栏 */
.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(100% - 28px);
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.5);
  padding: 0 14px;
  z-index: 2;
}
.top-bar .title {
  font-size: 24px;
  letter-spacing: 1px;
  font-weight: bold;
  color: #fff;
  text-shadow: 1px 1px 0 #000;
}
.title span {
  letter-spacing: 0px;
  font-size: 16px;
  font-weight: normal;
  display: block;
  color: #eee;
}
.top-bar .countdown {
  font-size: 20px;
  color: #ff4d4f;
  font-weight: bold;
  text-shadow: 1px 1px 0 #000;
}

/* 主操作按钮 */
.action-buttons {
  position: absolute;
  bottom: 40%;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 24px;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(2, 88px);
}
.action-button {
  width: 88px;
  height: 88px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 0 8px rgba(255, 122, 0, 0.8);
  transition: all 0.2s ease;
}
.action-button:hover {
  box-shadow:
    0 0 12px rgba(255, 122, 0, 1),
    0 0 24px rgba(255, 122, 0, 0.5);
  transform: scale(1.05);
}
.btn-label {
  margin-top: 6px;
  font-size: 14px;
  color: #fff;
  text-align: center;
  text-shadow: 1px 1px 0 #000;
}

/* 底部信息区 */
.bottom-info {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  z-index: 2;
}
</style>
