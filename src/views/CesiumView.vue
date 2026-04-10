<template>
  <div class="cesium-container">
    <nav class="nav">
      <router-link to="/" class="logo">Vue3 + Cesium</router-link>
      <div class="nav-links">
        <router-link to="/">首页</router-link>
        <router-link to="/cesium">地图</router-link>
        <router-link to="/about">关于</router-link>
      </div>
    </nav>
    <CesiumViewer />
  </div>
</template>

<script setup lang="ts">
import CesiumViewer from '@/components/CesiumViewer.vue'
</script>

<style scoped>
.cesium-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 14px;
  opacity: 0.9;
  transition: opacity 0.3s;
}

.nav-links a:hover {
  opacity: 1;
}
</style>
