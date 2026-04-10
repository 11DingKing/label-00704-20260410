<template>
  <div class="test-section">
    <!-- 进度条 -->
    <div class="progress-wrapper">
      <div class="progress-header">
        <span class="progress-label">答题进度</span>
        <span class="progress-count">
          <span>{{ answeredCount }}</span> / {{ totalQuestions }} 题
        </span>
      </div>
      <div class="progress-container">
        <div class="progress-bar" :style="{ width: progressPercent + '%' }"></div>
      </div>
    </div>

    <!-- 题目列表 -->
    <div class="questions-container">
      <QuestionCard
        v-for="(question, index) in questions"
        :key="index"
        :index="index"
        :question="question"
        :answer="answers[index]"
        @select="(value) => $emit('update:answer', { index, value })"
      />
    </div>

    <!-- 提交按钮 -->
    <div class="submit-wrapper">
      <button 
        class="submit-btn" 
        :disabled="!isComplete"
        @click="$emit('submit')"
      >
        查看测试结果
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { questions } from '../data/questions'
import QuestionCard from './QuestionCard.vue'

const props = defineProps({
  answers: Array
})

defineEmits(['update:answer', 'submit'])

const totalQuestions = questions.length
const answeredCount = computed(() => props.answers.filter(a => a !== null).length)
const progressPercent = computed(() => (answeredCount.value / totalQuestions) * 100)
const isComplete = computed(() => answeredCount.value === totalQuestions)
</script>

<style scoped>
.progress-wrapper {
  background: var(--glass-bg-solid);
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 20px 24px;
  margin-bottom: 30px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--glass-border);
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.progress-label {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
}

.progress-count {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.progress-count span {
  font-weight: 700;
  color: #6366f1;
  font-size: 1.1rem;
}

.progress-container {
  background: #e2e8f0;
  border-radius: 10px;
  height: 10px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--secondary-gradient);
  border-radius: 10px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.submit-wrapper {
  text-align: center;
  padding: 20px 0 40px;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px 48px;
  background: var(--secondary-gradient);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1.15rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
  font-family: inherit;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
}

.submit-btn:disabled {
  background: linear-gradient(135deg, #cbd5e1, #94a3b8);
  cursor: not-allowed;
  box-shadow: none;
}

.submit-btn svg {
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;
}

.submit-btn:hover:not(:disabled) svg {
  transform: translateX(4px);
}
</style>
