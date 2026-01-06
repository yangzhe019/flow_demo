<template>
  <header class="app-header">
    <div class="header-content">
      <!-- Logo and Title -->
      <div class="header-left">
        <div class="logo-container">
          <div class="logo-icon">🛒</div>
          <div class="logo-text">
            <h1 class="title">采购全流程跟踪</h1>
            <p class="subtitle">PURCHASE ORDER TRACKING SYSTEM</p>
          </div>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="header-center">
        <div class="search-container">
          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="PO250887000122"
            @keyup.enter="handleSearch"
          />
          <button class="search-button" @click="handleSearch">
            <span class="search-icon">🔍</span>
            <span>查询</span>
          </button>
        </div>
      </div>

      <!-- User Actions -->
      <div class="header-right">
        <button class="icon-button" title="通知">
          <span class="notification-badge">3</span>
          🔔
        </button>
        <button class="icon-button" title="设置">⚙️</button>
        <div class="user-avatar">👤</div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const searchQuery = ref('PO250887000122')

const emit = defineEmits<{
  search: [query: string]
}>()

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim())
  }
}
</script>

<style scoped>
.app-header {
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md) var(--spacing-xl);
  gap: var(--spacing-xl);
}

/* Left Section - Logo */
.header-left {
  flex-shrink: 0;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.logo-icon {
  font-size: 2.5rem;
  filter: drop-shadow(0 0 10px rgba(72, 202, 228, 0.5));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: 0.5px;
  margin: 0;
}

.subtitle {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  font-weight: 500;
  letter-spacing: 1px;
  margin: 0;
}

/* Center Section - Search */
.header-center {
  flex: 1;
  max-width: 600px;
}

.search-container {
  display: flex;
  gap: var(--spacing-sm);
  width: 100%;
}

.search-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition: all var(--transition-base);
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(72, 202, 228, 0.1);
  background: var(--color-bg-primary);
}

.search-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-xl);
  font-size: var(--font-size-base);
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
}

.search-button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.search-button:active {
  transform: translateY(0);
}

.search-icon {
  font-size: var(--font-size-lg);
}

/* Right Section - User Actions */
.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-shrink: 0;
}

.icon-button {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xl);
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.icon-button:hover {
  background: var(--color-bg-hover);
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: white;
  background: var(--color-danger);
  border-radius: var(--radius-full);
  padding: 0 4px;
  box-shadow: var(--shadow-sm);
}

.user-avatar {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xl);
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-base);
}

.user-avatar:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-glow);
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-wrap: wrap;
    gap: var(--spacing-md);
  }

  .header-center {
    order: 3;
    flex-basis: 100%;
    max-width: 100%;
  }

  .subtitle {
    display: none;
  }
}
</style>
