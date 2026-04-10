<template>
  <div class="results-section" ref="resultsEl">
    <!-- 主结果卡片 -->
    <div class="result-card" ref="mainResultCard">
      <div class="result-header">
        <div class="result-icon">✨</div>
        <h2 class="result-title">测试结果分析</h2>
      </div>
      
      <!-- 性格类型 -->
      <div class="personality-result">
        <div class="personality-badge">
          <div class="personality-type">{{ personality.type }}</div>
        </div>
        <div class="personality-title">{{ personality.title }}</div>
        <p class="personality-desc">{{ personality.description }}</p>
      </div>

      <!-- 分数展示 -->
      <div class="score-breakdown">
        <div class="score-item e-type">
          <div class="score-tag">E</div>
          <div class="score-icon">🌟</div>
          <div class="score-value e-score">{{ animatedEScore }}</div>
          <div class="score-percent">{{ ePercent }}%</div>
          <div class="score-label">外向倾向 (Extrovert)</div>
        </div>
        <div class="score-item i-type">
          <div class="score-tag">I</div>
          <div class="score-icon">🎯</div>
          <div class="score-value i-score">{{ animatedIScore }}</div>
          <div class="score-percent">{{ iPercent }}%</div>
          <div class="score-label">内向倾向 (Introvert)</div>
        </div>
      </div>

      <!-- 倾向条 -->
      <div class="tendency-bar-wrapper">
        <div class="tendency-labels">
          <span class="tendency-label e">外向 E</span>
          <span class="tendency-label i">内向 I</span>
        </div>
        <div class="tendency-bar">
          <div class="tendency-fill e" :style="{ width: ePercent + '%' }"></div>
          <div class="tendency-fill i" :style="{ width: iPercent + '%' }"></div>
        </div>
        <div class="tendency-values">
          <span>{{ ePercent }}%</span>
          <span>{{ iPercent }}%</span>
        </div>
      </div>

      <!-- 柱状图 -->
      <div class="chart-wrapper">
        <h4 class="chart-title">📊 E/I 得分柱状图</h4>
        <div class="chart-container">
          <canvas ref="barChartCanvas"></canvas>
        </div>
      </div>

      <!-- 雷达图 -->
      <div class="chart-wrapper">
        <h4 class="chart-title">🎯 性格维度雷达图</h4>
        <div class="chart-container">
          <canvas ref="radarChartCanvas"></canvas>
        </div>
      </div>
    </div>

    <!-- 详细分析卡片 -->
    <div class="result-card analysis-card">
      <div class="analysis-header">
        <div class="analysis-icon">📊</div>
        <div>
          <h3 class="analysis-title">详细分析</h3>
          <p class="analysis-subtitle">基于你的测试结果</p>
        </div>
      </div>
      
      <div class="analysis-grid">
        <div class="analysis-item strengths">
          <h4>💪 你的优势</h4>
          <ul>
            <li v-for="s in personality.strengths" :key="s">{{ s }}</li>
          </ul>
        </div>
        <div class="analysis-item challenges">
          <h4>🎯 成长空间</h4>
          <ul>
            <li v-for="c in personality.challenges" :key="c">{{ c }}</li>
          </ul>
        </div>
      </div>
      
      <div class="analysis-tips">
        <h4>💡 建议</h4>
        <p>{{ personality.tips }}</p>
      </div>
    </div>

    <!-- 职业推荐卡片 -->
    <div class="result-card">
      <div class="careers-section">
        <div class="careers-header">
          <div class="careers-icon">💼</div>
          <div>
            <h3 class="careers-title">推荐职业方向</h3>
            <p class="careers-subtitle">基于你的性格特质匹配的职业建议</p>
          </div>
        </div>
        <div class="careers-grid">
          <div 
            v-for="(career, index) in careers" 
            :key="career.name"
            class="career-item"
            :style="{ animationDelay: `${0.1 + index * 0.05}s` }"
          >
            <div class="career-name">{{ career.name }}</div>
            <div class="career-desc">{{ career.desc }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 重新测试按钮 -->
    <button class="restart-btn" @click="$emit('restart')">
      🔄 重新测试
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const props = defineProps({
  scores: Object,
  personality: Object,
  careers: Array
})

defineEmits(['restart'])

const resultsEl = ref(null)
const mainResultCard = ref(null)
const barChartCanvas = ref(null)
const radarChartCanvas = ref(null)
const animatedEScore = ref(0)
const animatedIScore = ref(0)
let barChart = null
let radarChart = null

// 计算百分比
const ePercent = computed(() => {
  const total = props.scores.eScore + props.scores.iScore
  return total > 0 ? Math.round((props.scores.eScore / total) * 100) : 50
})

const iPercent = computed(() => {
  const total = props.scores.eScore + props.scores.iScore
  return total > 0 ? Math.round((props.scores.iScore / total) * 100) : 50
})

const animateValue = (target, end, duration = 1200) => {
  const start = 0
  const startTime = performance.now()
  
  const update = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easeProgress = 1 - Math.pow(1 - progress, 3)
    target.value = Math.round(start + (end - start) * easeProgress)
    
    if (progress < 1) requestAnimationFrame(update)
  }
  
  requestAnimationFrame(update)
}

const drawBarChart = () => {
  if (!barChartCanvas.value) return
  
  if (barChart) barChart.destroy()
  
  barChart = new Chart(barChartCanvas.value, {
    type: 'bar',
    data: {
      labels: ['E 外向倾向', 'I 内向倾向'],
      datasets: [{
        data: [props.scores.eScore, props.scores.iScore],
        backgroundColor: ['rgba(59, 130, 246, 0.85)', 'rgba(249, 115, 22, 0.85)'],
        borderColor: ['rgba(59, 130, 246, 1)', 'rgba(249, 115, 22, 1)'],
        borderWidth: 2,
        borderRadius: 12,
        barThickness: 70
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          padding: 12,
          cornerRadius: 10,
          callbacks: {
            label: (ctx) => `得分: ${ctx.raw} 分 (${ctx.dataIndex === 0 ? ePercent.value : iPercent.value}%)`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 60,
          ticks: { stepSize: 15, color: '#64748b' },
          grid: { color: 'rgba(0, 0, 0, 0.05)' },
          title: { display: true, text: '得分', color: '#64748b' }
        },
        x: {
          ticks: { font: { weight: '600', size: 13 }, color: '#334155' },
          grid: { display: false }
        }
      },
      animation: { duration: 1500, easing: 'easeOutQuart' }
    },
    plugins: [{
      afterDatasetsDraw: (chart) => {
        const ctx = chart.ctx
        chart.data.datasets.forEach((dataset, i) => {
          const meta = chart.getDatasetMeta(i)
          meta.data.forEach((bar, index) => {
            const value = dataset.data[index]
            const percent = index === 0 ? ePercent.value : iPercent.value
            ctx.fillStyle = '#1e293b'
            ctx.font = 'bold 16px "Noto Sans SC", sans-serif'
            ctx.textAlign = 'center'
            ctx.fillText(`${value}分`, bar.x, bar.y - 8)
          })
        })
      }
    }]
  })
}

const drawRadarChart = () => {
  if (!radarChartCanvas.value) return
  
  if (radarChart) radarChart.destroy()
  
  // 基于 E/I 得分计算各维度
  const eScore = props.scores.eScore
  const iScore = props.scores.iScore
  const total = eScore + iScore || 1
  
  radarChart = new Chart(radarChartCanvas.value, {
    type: 'radar',
    data: {
      labels: ['社交能量', '表达方式', '思考模式', '环境偏好', '行动风格', '关系深度'],
      datasets: [
        {
          label: 'E 外向维度',
          data: [
            Math.round((eScore / total) * 100),
            Math.round((eScore / total) * 95),
            Math.round((eScore / total) * 85),
            Math.round((eScore / total) * 90),
            Math.round((eScore / total) * 88),
            Math.round((eScore / total) * 75)
          ],
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(59, 130, 246, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(59, 130, 246, 1)'
        },
        {
          label: 'I 内向维度',
          data: [
            Math.round((iScore / total) * 100),
            Math.round((iScore / total) * 95),
            Math.round((iScore / total) * 85),
            Math.round((iScore / total) * 90),
            Math.round((iScore / total) * 88),
            Math.round((iScore / total) * 75)
          ],
          backgroundColor: 'rgba(249, 115, 22, 0.2)',
          borderColor: 'rgba(249, 115, 22, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(249, 115, 22, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(249, 115, 22, 1)'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            font: { size: 13, weight: '500' }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          padding: 12,
          cornerRadius: 10
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { stepSize: 25, display: false },
          grid: { color: 'rgba(0, 0, 0, 0.1)' },
          angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
          pointLabels: {
            font: { size: 12, weight: '500' },
            color: '#334155'
          }
        }
      },
      animation: { duration: 1500, easing: 'easeOutQuart' }
    }
  })
}

onMounted(() => {
  animateValue(animatedEScore, props.scores.eScore)
  animateValue(animatedIScore, props.scores.iScore)
  setTimeout(() => {
    drawBarChart()
    drawRadarChart()
  }, 300)
})

watch(() => props.scores, () => {
  animateValue(animatedEScore, props.scores.eScore)
  animateValue(animatedIScore, props.scores.iScore)
  drawBarChart()
  drawRadarChart()
}, { deep: true })

// 暴露给父组件用于截图
defineExpose({
  resultsEl,
  mainResultCard
})
</script>

<style scoped>
.results-section {
  animation: fadeInUp 0.6s ease-out;
}

.result-card {
  background: var(--glass-bg-solid);
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--border-radius);
  padding: 40px;
  margin-bottom: 24px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--glass-border);
}

.result-header {
  text-align: center;
  margin-bottom: 32px;
}

.result-icon {
  width: 90px;
  height: 90px;
  background: var(--primary-gradient);
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 3rem;
  box-shadow: 0 15px 35px rgba(99, 102, 241, 0.3);
  animation: bounceIn 0.8s ease-out 0.3s backwards;
}

@keyframes bounceIn {
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}

.result-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
}

.personality-result {
  text-align: center;
  margin: 32px 0;
}

.personality-badge {
  display: inline-block;
  padding: 12px 36px;
  background: var(--primary-gradient);
  border-radius: 50px;
  margin-bottom: 12px;
}

.personality-type {
  font-size: 2.2rem;
  font-weight: 700;
  color: white;
  letter-spacing: 2px;
}

.personality-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.personality-desc {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.9;
  max-width: 600px;
  margin: 0 auto;
}

.score-breakdown {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 32px 0;
}

.score-item {
  text-align: center;
  padding: 24px 32px;
  border-radius: 20px;
  min-width: 140px;
  transition: var(--transition);
}

.score-item:hover { transform: translateY(-4px); }
.score-item.e-type { background: linear-gradient(135deg, #eff6ff, #dbeafe); }
.score-item.i-type { background: linear-gradient(135deg, #fff7ed, #ffedd5); }

.score-tag {
  position: absolute;
  top: -10px;
  right: -10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  color: white;
}

.score-item.e-type .score-tag { background: var(--e-color); }
.score-item.i-type .score-tag { background: var(--i-color); }

.score-item {
  text-align: center;
  padding: 24px 32px;
  border-radius: 20px;
  min-width: 160px;
  transition: var(--transition);
  position: relative;
}

.score-icon { font-size: 1.8rem; margin-bottom: 8px; }
.score-value { font-size: 2.8rem; font-weight: 700; line-height: 1; }
.score-value.e-score { color: var(--e-color); }
.score-value.i-score { color: var(--i-color); }

.score-percent {
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 4px;
  opacity: 0.8;
}

.score-item.e-type .score-percent { color: var(--e-color); }
.score-item.i-type .score-percent { color: var(--i-color); }

.score-label { font-size: 0.85rem; color: var(--text-secondary); margin-top: 8px; font-weight: 500; }

/* 倾向条 */
.tendency-bar-wrapper {
  margin: 32px 0;
  padding: 0 20px;
}

.tendency-labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.tendency-label {
  font-weight: 600;
  font-size: 0.9rem;
}

.tendency-label.e { color: var(--e-color); }
.tendency-label.i { color: var(--i-color); }

.tendency-bar {
  display: flex;
  height: 24px;
  border-radius: 12px;
  overflow: hidden;
  background: #e2e8f0;
}

.tendency-fill {
  height: 100%;
  transition: width 1s ease-out;
}

.tendency-fill.e { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
.tendency-fill.i { background: linear-gradient(90deg, #fb923c, #f97316); }

.tendency-values {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.chart-wrapper {
  background: #f8fafc;
  border-radius: 16px;
  padding: 24px;
  margin-top: 24px;
}

.chart-title {
  text-align: center;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.chart-container {
  max-width: 450px;
  margin: 0 auto;
}

/* 详细分析 */
.analysis-card { background: linear-gradient(135deg, #fefce8, #fef9c3); }

.analysis-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.analysis-icon {
  width: 48px;
  height: 48px;
  background: var(--primary-gradient);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
}

.analysis-title { font-size: 1.3rem; font-weight: 600; color: var(--text-primary); }
.analysis-subtitle { font-size: 0.9rem; color: var(--text-muted); }

.analysis-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.analysis-item {
  background: white;
  padding: 20px;
  border-radius: 16px;
}

.analysis-item h4 {
  font-size: 1rem;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.analysis-item ul {
  list-style: none;
  padding: 0;
}

.analysis-item li {
  padding: 6px 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  position: relative;
  padding-left: 16px;
}

.analysis-item li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #6366f1;
}

.analysis-tips {
  background: white;
  padding: 20px;
  border-radius: 16px;
}

.analysis-tips h4 {
  font-size: 1rem;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.analysis-tips p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.7;
}

/* 职业推荐 */
.careers-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.careers-icon {
  width: 48px;
  height: 48px;
  background: var(--primary-gradient);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
}

.careers-title { font-size: 1.3rem; font-weight: 600; color: var(--text-primary); }
.careers-subtitle { font-size: 0.9rem; color: var(--text-muted); }

.careers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.career-item {
  background: white;
  padding: 20px;
  border-radius: 14px;
  transition: var(--transition);
  border: 1px solid #e2e8f0;
  animation: fadeInUp 0.4s ease-out backwards;
}

.career-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: #6366f1;
}

.career-name {
  font-weight: 600;
  font-size: 1rem;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.career-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.restart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 40px;
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  margin: 30px auto 0;
  font-family: inherit;
}

.restart-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 35px rgba(99, 102, 241, 0.4);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .result-card { padding: 28px 20px; }
  .score-breakdown { gap: 20px; }
  .score-item { padding: 20px 24px; min-width: 120px; }
  .score-value { font-size: 2.2rem; }
  .analysis-grid { grid-template-columns: 1fr; }
  .careers-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
}

@media (max-width: 480px) {
  .personality-type { font-size: 1.8rem; }
}
</style>
