<template>
  <div class="app">
    <div class="bg-animation"></div>
    
    <!-- Toast 通知 -->
    <ToastContainer ref="toastRef" />
    
    <!-- 加载动画 -->
    <LoadingOverlay :visible="isLoading" />
    
    <!-- 工具栏 -->
    <div class="toolbar">
      <button class="toolbar-btn" @click="showHistoryModal = true" title="历史记录">
        📊
      </button>
    </div>

    <div class="container">
      <!-- 头部 -->
      <header class="header">
        <div class="header-icon">🧠</div>
        <h1>性格倾向测试</h1>
        <p>深入探索你的内在性格特质，发现最适合你的职业发展方向</p>
      </header>

      <!-- 测试区域 -->
      <TestSection 
        v-if="!showResults"
        :answers="answers"
        @update:answer="updateAnswer"
        @submit="submitTest"
      />

      <!-- 结果区域 -->
      <ResultSection 
        v-else
        :scores="scores"
        :personality="personality"
        :careers="recommendedCareers"
        @restart="restartTest"
      />
    </div>

    <!-- 历史记录弹窗 -->
    <HistoryModal 
      :visible="showHistoryModal"
      :history="testHistory"
      @close="showHistoryModal = false"
      @clear="clearHistory"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { questions, careerData, personalityDescriptions } from './data/questions'
import ToastContainer from './components/ToastContainer.vue'
import LoadingOverlay from './components/LoadingOverlay.vue'
import TestSection from './components/TestSection.vue'
import ResultSection from './components/ResultSection.vue'
import HistoryModal from './components/HistoryModal.vue'

// 状态
const answers = ref(new Array(20).fill(null))
const showResults = ref(false)
const isLoading = ref(false)
const showHistoryModal = ref(false)
const testHistory = ref([])
const toastRef = ref(null)

// 计算属性
const scores = computed(() => {
  let eScore = 0
  let iScore = 0
  answers.value.forEach(value => {
    if (value !== null) {
      if (value <= 3) {
        eScore += (4 - value)
      } else {
        iScore += (value - 3)
      }
    }
  })
  return { eScore, iScore }
})

const personality = computed(() => {
  const { eScore, iScore } = scores.value
  const total = eScore + iScore
  if (total === 0) return personalityDescriptions.balanced
  
  const ePercentage = Math.round((eScore / total) * 100)
  
  if (ePercentage >= 70) return personalityDescriptions.highE
  if (ePercentage >= 55) return personalityDescriptions.moderateE
  if (ePercentage <= 30) return personalityDescriptions.highI
  if (ePercentage <= 45) return personalityDescriptions.moderateI
  return personalityDescriptions.balanced
})

const recommendedCareers = computed(() => {
  const { eScore, iScore } = scores.value
  const total = eScore + iScore
  if (total === 0) return careerData.balanced
  
  const ePercentage = Math.round((eScore / total) * 100)
  
  if (ePercentage >= 70) return careerData.highE
  if (ePercentage >= 55) return careerData.moderateE
  if (ePercentage <= 30) return careerData.highI
  if (ePercentage <= 45) return careerData.moderateI
  return careerData.balanced
})

// 方法
const updateAnswer = ({ index, value }) => {
  const isFirstAnswer = answers.value[index] === null
  answers.value[index] = value
  saveProgress()
  
  if (isFirstAnswer) {
    const answered = answers.value.filter(a => a !== null).length
    if (answered === 1) {
      showToast('success', '很好！', '继续回答剩余问题')
    } else if (answered === 10) {
      showToast('info', '已完成一半', '再接再厉！')
    } else if (answered === 20) {
      showToast('success', '全部完成！', '点击下方按钮查看结果')
    }
  }
}

const submitTest = () => {
  isLoading.value = true
  setTimeout(() => {
    saveToHistory()
    localStorage.removeItem('eiTestProgress')
    isLoading.value = false
    showResults.value = true
    showToast('success', '分析完成', '已为你生成详细的性格分析报告')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 1500)
}

const restartTest = () => {
  answers.value = new Array(20).fill(null)
  showResults.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
  showToast('info', '已重置', '开始新的测试吧！')
}

const saveProgress = () => {
  localStorage.setItem('eiTestProgress', JSON.stringify(answers.value))
}

const loadProgress = () => {
  const saved = localStorage.getItem('eiTestProgress')
  if (saved) {
    const parsed = JSON.parse(saved)
    answers.value = parsed
    const progress = parsed.filter(a => a !== null).length
    if (progress > 0) {
      showToast('info', '继续上次测试', `已恢复 ${progress} 道题的答案`)
    }
  }
}

const saveToHistory = () => {
  const history = JSON.parse(localStorage.getItem('eiTestHistory') || '[]')
  history.unshift({
    date: new Date().toLocaleString('zh-CN'),
    eScore: scores.value.eScore,
    iScore: scores.value.iScore,
    type: personality.value.type
  })
  if (history.length > 10) history.pop()
  localStorage.setItem('eiTestHistory', JSON.stringify(history))
  testHistory.value = history
}

const loadHistory = () => {
  testHistory.value = JSON.parse(localStorage.getItem('eiTestHistory') || '[]')
}

const clearHistory = () => {
  localStorage.removeItem('eiTestHistory')
  testHistory.value = []
  showToast('success', '已清空', '历史记录已删除')
}

const showToast = (type, title, message) => {
  toastRef.value?.show(type, title, message)
}

// 生命周期
onMounted(() => {
  loadProgress()
  loadHistory()
})
</script>

<style scoped>
.app {
  min-height: 100vh;
  position: relative;
}

.toolbar {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 12px;
  z-index: 100;
}

.toolbar-btn {
  width: 50px;
  height: 50px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: var(--transition);
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toolbar-btn:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-lg);
}

.container {
  max-width: 920px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.header {
  text-align: center;
  color: white;
  margin-bottom: 40px;
  animation: fadeInDown 0.8s ease-out;
}

.header-icon {
  width: 80px;
  height: 80px;
  background: var(--glass-bg);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2.5rem;
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(10px);
}

.header h1 {
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 12px;
  text-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.header p {
  font-size: 1.15rem;
  opacity: 0.9;
  font-weight: 300;
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .toolbar {
    top: 10px;
    right: 10px;
  }
  
  .toolbar-btn {
    width: 44px;
    height: 44px;
  }
  
  .header h1 {
    font-size: 2rem;
  }
  
  .header p {
    font-size: 1rem;
  }
}
</style>
