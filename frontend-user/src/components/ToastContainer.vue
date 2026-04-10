<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div 
        v-for="toast in toasts" 
        :key="toast.id" 
        :class="['toast', toast.type]"
      >
        <div class="toast-icon">{{ icons[toast.type] }}</div>
        <div class="toast-content">
          <div class="toast-title">{{ toast.title }}</div>
          <div v-if="toast.message" class="toast-message">{{ toast.message }}</div>
        </div>
        <button class="toast-close" @click="remove(toast.id)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const toasts = ref([])
const icons = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' }
let id = 0

const show = (type, title, message, duration = 3000) => {
  const toastId = ++id
  toasts.value.push({ id: toastId, type, title, message })
  if (duration > 0) {
    setTimeout(() => remove(toastId), duration)
  }
}

const remove = (toastId) => {
  const index = toasts.value.findIndex(t => t.id === toastId)
  if (index > -1) toasts.value.splice(index, 1)
}

defineExpose({ show })
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
  pointer-events: none;
}

.toast {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  padding: 16px 24px;
  border-radius: 14px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--glass-border);
  display: flex;
  align-items: center;
  gap: 12px;
  pointer-events: auto;
  max-width: 400px;
}

.toast-icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
  color: white;
}

.toast.success .toast-icon { background: linear-gradient(135deg, #10b981, #34d399); }
.toast.info .toast-icon { background: var(--secondary-gradient); }
.toast.warning .toast-icon { background: var(--accent-gradient); }
.toast.error .toast-icon { background: linear-gradient(135deg, #ef4444, #f87171); }

.toast-content { flex: 1; }
.toast-title { font-weight: 600; font-size: 0.95rem; color: var(--text-primary); }
.toast-message { font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px; }

.toast-close {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: var(--transition);
}

.toast-close:hover { background: #f1f5f9; color: var(--text-primary); }

.toast-enter-active { animation: toastIn 0.4s ease; }
.toast-leave-active { animation: toastOut 0.3s ease forwards; }

@keyframes toastIn {
  from { opacity: 0; transform: translateY(-20px) scale(0.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes toastOut {
  to { opacity: 0; transform: translateY(-20px) scale(0.9); }
}
</style>
