<template>
  <Transition name="modal">
    <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">📊 历史记录</h3>
          <button class="modal-close" @click="$emit('close')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <div v-if="history.length === 0" class="no-history">
          <div class="no-history-icon">📭</div>
          <p>暂无历史记录</p>
          <p class="no-history-hint">完成测试后将自动保存记录</p>
        </div>
        
        <div v-else class="history-list">
          <div v-for="(item, index) in history" :key="index" class="history-item">
            <div class="history-date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              {{ item.date }}
            </div>
            <div class="history-type">{{ item.type }}</div>
            <div class="history-scores">
              <div class="history-score">
                <div class="history-score-dot e"></div>
                <span class="history-score-value" style="color: var(--e-color);">{{ item.eScore }}</span>
                <span class="history-score-label">外向</span>
              </div>
              <div class="history-score">
                <div class="history-score-dot i"></div>
                <span class="history-score-value" style="color: var(--i-color);">{{ item.iScore }}</span>
                <span class="history-score-label">内向</span>
              </div>
            </div>
          </div>
          
          <button class="clear-btn" @click="$emit('clear')">
            🗑️ 清空历史记录
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  visible: Boolean,
  history: Array
})

defineEmits(['close', 'clear'])
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  border-radius: 24px;
  padding: 32px;
  max-width: 480px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: var(--shadow-lg);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.modal-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-primary);
}

.modal-close {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: none;
  background: #f1f5f9;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.modal-close:hover { background: #e2e8f0; }

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  background: #f8fafc;
  padding: 18px 20px;
  border-radius: 16px;
  transition: var(--transition);
  border: 1px solid transparent;
}

.history-item:hover {
  border-color: #e2e8f0;
  transform: translateX(4px);
}

.history-date {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.history-type {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.history-scores {
  display: flex;
  gap: 24px;
}

.history-score {
  display: flex;
  align-items: center;
  gap: 8px;
}

.history-score-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.history-score-dot.e { background: var(--e-color); }
.history-score-dot.i { background: var(--i-color); }

.history-score-value {
  font-weight: 600;
  font-size: 1.1rem;
}

.history-score-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.no-history {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-muted);
}

.no-history-icon {
  font-size: 3rem;
  margin-bottom: 12px;
  opacity: 0.5;
}

.no-history-hint {
  font-size: 0.85rem;
  margin-top: 8px;
}

.clear-btn {
  margin-top: 16px;
  padding: 12px 20px;
  background: #fef2f2;
  color: #ef4444;
  border: none;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
}

.clear-btn:hover {
  background: #fee2e2;
}

.modal-enter-active { animation: fadeIn 0.3s ease; }
.modal-leave-active { animation: fadeIn 0.3s ease reverse; }

.modal-enter-active .modal-content { animation: modalIn 0.4s ease; }
.modal-leave-active .modal-content { animation: modalIn 0.3s ease reverse; }

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes modalIn {
  from { opacity: 0; transform: scale(0.95) translateY(20px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
</style>
