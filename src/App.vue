<script setup>
import Header from './components/layout/Header.vue'
import Sidebar from './components/layout/Sidebar.vue'
import MobileNav from './components/layout/MobileNav.vue'
</script>

<template>
  <div id="app">
    <Header />
    <div class="app-content">
      <Sidebar />
      <main class="main-content">
        <router-view />
      </main>
    </div>
    <MobileNav />
  </div>
</template>
