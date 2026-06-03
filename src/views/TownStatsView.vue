<template>
  <div class="report-card">
    <!-- 顶部标题区 -->
    <div class="report-header">
      <div class="title-wrap">
        <div class="title">统计簿</div>
        <div class="sub-title">王国203年 · 夏月</div>
      </div>

      <div class="header-meta">
        <span class="meta-pill">月报</span>
        <span class="meta-pill">人口 / 建筑 / 土地</span>
      </div>
    </div>

    <!-- 顶部概览条 -->
    <div class="overview-bar">
      <div class="overview-item">
        <div class="overview-label">王国指数</div>
        <div class="overview-value">B-</div>
      </div>
      <div class="overview-item">
        <div class="overview-label">本期波动</div>
        <div class="overview-value up">+2.6%</div>
      </div>
      <div class="overview-item">
        <div class="overview-label">数据完整度</div>
        <div class="overview-value">98%</div>
      </div>
    </div>

    <!-- 核心数字块 -->
    <div class="stats-grid">
      <div
        class="stat-block"
        v-for="(item, index) in mainStats"
        :key="item.label"
        :class="{ featured: index === 0 }"
      >
        <div class="stat-top">
          <span class="stat-badge">核心</span>
          <span class="stat-trend" :class="item.trendClass">
            {{ item.trend }}
          </span>
        </div>

        <div class="number">{{ item.value }}</div>
        <div class="label">{{ item.label }}</div>

        <div class="mini-line">
          <span class="mini-line-fill" :class="item.trendClass"></span>
        </div>
      </div>
    </div>

    <!-- 结构化统计 -->
    <div class="section-block">
      <div class="section-head">
        <span class="section-title">结构统计</span>
        <span class="section-subtitle">人口 / 资源 / 建筑占比</span>
      </div>

      <div class="detail-list">
        <div class="detail-row" v-for="item in extraStats" :key="item.label">
          <div class="detail-left">
            <span class="dot" :class="item.trendClass"></span>
            <span class="label">{{ item.label }}</span>
          </div>

          <div class="detail-right">
            <span class="value">{{ item.value }}</span>
            <span class="trend" :class="item.trendClass">{{ item.trend }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计摘要区 -->
    <div class="summary-block">
      <div class="summary-title">综合摘要</div>
      <div class="summary-grid">
        <div class="summary-item">
          <div class="summary-label">人口增幅</div>
          <div class="summary-value up">良好</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">建筑扩张</div>
          <div class="summary-value neutral">平稳</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">土地利用</div>
          <div class="summary-value up">提升</div>
        </div>
      </div>
    </div>

    <!-- 底部备注 -->
    <div class="report-footer">
      <div class="footer-line"></div>
      <div class="footer-text">汇总：陛下的幕僚</div>
    </div>
  </div>
</template>

<script setup lang="ts">
const mainStats = [
  { label: '人口总数', value: 1284, trend: '+5%', trendClass: 'up' },
  { label: '劳动力', value: 860, trend: '+3%', trendClass: 'up' },
  { label: '建筑数', value: 128, trend: '-2%', trendClass: 'down' },
  { label: '农田', value: 43, trend: '0%', trendClass: 'neutral' },
]

const extraStats = [
  { label: '儿童', value: 210, trend: '+1%', trendClass: 'up' },
  { label: '老人', value: 214, trend: '-1%', trendClass: 'down' },
  { label: '工坊', value: 12, trend: '+4%', trendClass: 'up' },
  { label: '酒馆', value: 5, trend: '0%', trendClass: 'neutral' },
  { label: '可用土地', value: 250, trend: '+2%', trendClass: 'up' },
  { label: '耕地', value: 120, trend: '+1%', trendClass: 'up' },
]
</script>

<style scoped>
.report-card {
  inset: 0;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #222;
  position: relative;
  overflow: hidden;
}

.report-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(0, 0, 0, 0.02), rgba(0, 0, 0, 0)),
    radial-gradient(circle at top right, rgba(0, 0, 0, 0.03), transparent 35%);
  pointer-events: none;
}

.report-header {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

.title-wrap {
  flex: 1;
  min-width: 0;
}

.title {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.sub-title {
  margin-top: 4px;
  font-size: 13px;
  color: #777;
}

.header-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
}

.meta-pill {
  font-size: 11px;
  color: #666;
  background: #f7f7f7;
  border: 1px solid #ececec;
  padding: 4px 8px;
  border-radius: 999px;
  white-space: nowrap;
}

.overview-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  background: #fafafa;
  border: 1px solid #ededed;
  border-radius: 14px;
  padding: 10px;
  margin-bottom: 14px;
}

.overview-item {
  min-width: 0;
}

.overview-label {
  font-size: 11px;
  color: #888;
  margin-bottom: 3px;
}

.overview-value {
  font-size: 15px;
  font-weight: 700;
  color: #111;
}

.overview-value.up {
  color: #0daa0d;
}

.stats-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}

.stat-block {
  background: #fff;
  border: 1px solid #ececec;
  border-radius: 14px;
  padding: 12px 12px 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.035);
  min-height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stat-block.featured {
  background: linear-gradient(to bottom, #ffffff, #fbfbfb);
  border-color: #e6e6e6;
}

.stat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.stat-badge {
  font-size: 10px;
  color: #666;
  background: #f4f4f4;
  border-radius: 999px;
  padding: 3px 7px;
}

.stat-trend {
  font-size: 12px;
  font-weight: 600;
}

.number {
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.5px;
  color: #111;
  margin-top: 8px;
}

.label {
  font-size: 13px;
  color: #666;
  margin-top: 4px;
}

.mini-line {
  margin-top: 10px;
  height: 4px;
  background: #f2f2f2;
  border-radius: 999px;
  overflow: hidden;
}

.mini-line-fill {
  display: block;
  height: 100%;
  width: 72%;
  border-radius: inherit;
  opacity: 0.9;
}

.up {
  color: #0daa0d;
}

.down {
  color: #f10606;
}

.neutral {
  color: #999;
}

.mini-line-fill.up {
  background: linear-gradient(to right, #d9f5da, #7ddf83);
}

.mini-line-fill.down {
  background: linear-gradient(to right, #ffe2e2, #ff9c9c);
}

.mini-line-fill.neutral {
  background: linear-gradient(to right, #ececec, #d9d9d9);
}

.section-block {
  position: relative;
  border-top: 1px solid #efefef;
  padding-top: 12px;
  margin-top: 6px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #222;
}

.section-subtitle {
  font-size: 11px;
  color: #999;
}

.detail-list {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 14px;
  overflow: hidden;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-bottom: 1px solid #f3f3f3;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-left,
.detail-right {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.detail-left {
  flex: 1;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
  background: #ddd;
}

.dot.up {
  background: #0daa0d;
}

.dot.down {
  background: #f10606;
}

.dot.neutral {
  background: #aaa;
}

.detail-row .label {
  font-size: 13px;
  color: #555;
  margin-top: 0;
}

.detail-right .value {
  font-size: 14px;
  font-weight: 700;
  color: #111;
  min-width: 54px;
  text-align: right;
}

.trend {
  font-size: 12px;
  min-width: 38px;
  text-align: right;
  font-weight: 600;
}

.summary-block {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid #efefef;
}

.summary-title {
  font-size: 15px;
  font-weight: 700;
  color: #222;
  margin-bottom: 10px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.summary-item {
  background: #fbfbfb;
  border: 1px solid #ededed;
  border-radius: 12px;
  padding: 10px 8px;
  text-align: center;
}

.summary-label {
  font-size: 11px;
  color: #777;
}

.summary-value {
  margin-top: 4px;
  font-size: 13px;
  font-weight: 700;
}

.report-footer {
  position: relative;
  margin-top: 14px;
  padding-top: 10px;
  text-align: center;
}

.footer-line {
  height: 1px;
  background: linear-gradient(to right, transparent, #e7e7e7, transparent);
  margin-bottom: 10px;
}

.footer-text {
  font-size: 11px;
  color: #a0a0a0;
  letter-spacing: 0.2px;
}
</style>
