<template>
  <div :class="['question-card', { answered: answer !== null }]">
    <div class="question-header">
      <div class="question-number">{{ index + 1 }}</div>
      <span class="question-hint">选择更符合你的描述</span>
    </div>
    
    <div class="question-content">
      <div class="option-text left">{{ question.left }}</div>
      
      <div class="scale-container">
        <div class="scale-options">
          <div
            v-for="level in 6"
            :key="level"
            :class="['scale-option', `level-${level}`, { selected: answer === level }]"
            @click="$emit('select', level)"
          ></div>
        </div>
        <div class="scale-labels">
          <span class="scale-label left">← 更符合左侧</span>
          <span class="scale-label right">更符合右侧 →</span>
        </div>
      </div>
      
      <div class="option-text right">{{ question.right }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  index: Number,
  question: Object,
  answer: Number
})

defineEmits(['select'])
</script>

<style scoped>
.question-card {
  background: var(--glass-bg-solid);
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--border-radius);
  padding: 28px 32px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--glass-border);
  transition: var(--transition);
  animation: fadeInUp 0.5s ease-out backwards;
}

.question-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg), var(--shadow-glow);
}

.question-card.answered {
  box-shadow: var(--shadow-lg), var(--shadow-glow);
}

.question-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.question-number {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-gradient);
  color: white;
  min-width: 42px;
  height: 42px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
}

.question-hint {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.question-content {
  display: flex;
  align-items: stretch;
  gap: 16px;
}

.option-text {
  flex: 1;
  padding: 18px 20px;
  border-radius: 14px;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  transition: var(--transition);
}

.option-text.left {
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
}

.option-text.right {
  background: linear-gradient(135deg, #fff7ed, #ffedd5);
}

.scale-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-width: 220px;
  padding: 12px 0;
}

.scale-options {
  display: flex;
  gap: 10px;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 30px;
}

.scale-option {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scale-option::before {
  content: '';
  position: absolute;
  width: 0;
  height: 0;
  background: currentColor;
  border-radius: 50%;
  transition: var(--transition);
}

.scale-option:hover {
  transform: scale(1.2);
}

.scale-option:hover::before {
  width: 18px;
  height: 18px;
}

.scale-option.level-1 { border-color: #2563eb; color: #2563eb; }
.scale-option.level-2 { border-color: #3b82f6; color: #3b82f6; }
.scale-option.level-3 { border-color: #60a5fa; color: #60a5fa; }
.scale-option.level-4 { border-color: #fb923c; color: #fb923c; }
.scale-option.level-5 { border-color: #f97316; color: #f97316; }
.scale-option.level-6 { border-color: #ea580c; color: #ea580c; }

.scale-option.selected {
  transform: scale(1.15);
}

.scale-option.level-1.selected { background: #2563eb; }
.scale-option.level-2.selected { background: #3b82f6; }
.scale-option.level-3.selected { background: #60a5fa; }
.scale-option.level-4.selected { background: #fb923c; }
.scale-option.level-5.selected { background: #f97316; }
.scale-option.level-6.selected { background: #ea580c; }

.scale-option.selected::before {
  background: white;
  width: 10px;
  height: 10px;
}

.scale-labels {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0 8px;
}

.scale-label {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.scale-label.left { color: var(--e-color); }
.scale-label.right { color: var(--i-color); }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .question-card {
    padding: 24px 20px;
  }
  
  .question-content {
    flex-direction: column;
    gap: 16px;
  }
  
  .scale-container {
    order: 2;
    min-width: auto;
  }
  
  .option-text.left { order: 1; }
  .option-text.right { order: 3; }
}

@media (max-width: 480px) {
  .scale-options {
    gap: 6px;
    padding: 6px 10px;
  }
  
  .scale-option {
    width: 32px;
    height: 32px;
  }
  
  .option-text {
    font-size: 0.9rem;
    padding: 14px 16px;
  }
}
</style>
