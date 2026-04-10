<template>
  <div class="home">
    <nav class="nav">
      <router-link to="/" class="logo">Vue3 + Cesium</router-link>
      <div class="nav-links">
        <router-link to="/">首页</router-link>
        <router-link to="/cesium">地图</router-link>
        <router-link to="/about">关于</router-link>
      </div>
    </nav>
    <div class="hero">
      <h1>欢迎来到 Vue3 + Cesium 项目</h1>
      <p>基于 Vue 3 + TypeScript + Pinia + Vue Router + Cesium 的三维GIS应用</p>
      <div class="buttons">
        <router-link to="/cesium" class="btn primary">进入三维地球</router-link>
        <router-link to="/about" class="btn secondary">了解更多</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.home {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
}

.logo {
  font-size: 24px;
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
  font-size: 16px;
  opacity: 0.9;
  transition: opacity 0.3s;
}

.nav-links a:hover {
  opacity: 1;
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: calc(100% - 80px);
  text-align: center;
  padding: 0 20px;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 20px;
}

.hero p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 40px;
  max-width: 600px;
}

.buttons {
  display: flex;
  gap: 20px;
}

.btn {
  padding: 12px 32px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  transition: transform 0.3s, box-shadow 0.3s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.primary {
  background: white;
  color: #667eea;
}

.secondary {
  border: 2px solid white;
  color: white;
}
</style>
