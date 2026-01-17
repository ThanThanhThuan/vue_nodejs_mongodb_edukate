<template>
    <TopBar />
    <NavBar />
    <router-view />
    <FooterArea />
</template>

<script setup>
import TopBar from './components/common/TopBar.vue'
import NavBar from './components/common/NavBar.vue'
import FooterArea from './components/common/FooterArea.vue'
</script>