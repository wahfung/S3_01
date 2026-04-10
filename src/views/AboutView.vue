<template>
  <div class="about">
    <nav class="nav">
      <router-link to="/" class="logo">Vue3 + Cesium</router-link>
      <div class="nav-links">
        <router-link to="/">首页</router-link>
        <router-link to="/cesium">地图</router-link>
        <router-link to="/about">关于</router-link>
      </div>
    </nav>
    <div class="content">
      <h1>关于项目</h1>
      <div class="tech-stack">
        <h2>技术栈</h2>
        <ul>
          <li><strong>Vue 3</strong> - 渐进式 JavaScript 框架</li>
          <li><strong>TypeScript</strong> - 带有类型语法的 JavaScript</li>
          <li><strong>Pinia</strong> - Vue 官方状态管理库</li>
          <li><strong>Vue Router</strong> - Vue.js 官方路由</li>
          <li><strong>Cesium</strong> - 三维地球引擎</li>
          <li><strong>Vite</strong> - 下一代前端构建工具</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.about {
  width: 100%;
  height: 100%;
  background: #f5f7fa;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #667eea;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-links a {
  color: #333;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #667eea;
}

.content {
  max-width: 800px;
  margin: 60px auto;
  padding: 0 40px;
}

.content h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 40px;
}

.tech-stack h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
}

.tech-stack ul {
  list-style: none;
  padding: 0;
}

.tech-stack li {
  padding: 15px 20px;
  background: white;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.tech-stack strong {
  color: #667eea;
}
</style>
