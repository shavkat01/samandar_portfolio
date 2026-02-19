<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="min-h-screen bg-dark text-white font-sans selection:bg-primary selection:text-white">
    <NavBar />
    <RouterView />
  </div>
</template>

<style>
/* Global styles are in style.css */
</style>
