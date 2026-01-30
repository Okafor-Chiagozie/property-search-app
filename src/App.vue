<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <el-config-provider>
    <div class="app-layout">
      <header class="app-header">
        <div class="container header-content">
          <div class="logo">
            <el-icon :size="24" color="var(--el-color-primary)"><HomeFilled /></el-icon>
            <span class="logo-text">Prop<span class="text-primary">Search</span></span>
          </div>
          <nav class="main-nav">
            <el-link :underline="false" @click="$router.push('/')">Home</el-link>
            <el-link :underline="false" href="https://github.com/Okafor-Chiagozie/property-search-app" target="_blank">Github</el-link>
          </nav>
        </div>
      </header>

      <main class="app-main">
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </main>

      <footer class="app-footer">
        <div class="container footer-content">
          <p>&copy; 2026 Property Search - Built with Laravel 12 & Vue 3</p>
        </div>
      </footer>
    </div>
  </el-config-provider>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  height: 64px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.text-primary {
  color: var(--el-color-primary);
}

.main-nav {
  display: flex;
  gap: 24px;
}

.app-main {
  flex: 1;
  padding: 2rem 0;
}

.app-footer {
  padding: 2rem 0;
  background: #fff;
  border-top: 1px solid #e2e8f0;
  text-align: center;
  color: #64748b;
  font-size: 0.875rem;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
