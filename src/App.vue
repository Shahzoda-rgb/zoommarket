<template>
  <header class="header">
    <Navbar/>
  </header>
  <main class="main">
    <router-view/>
  </main>
</template>

<script setup>
import Navbar from "@/components/Navbar.vue";
import { onMounted } from "vue";
import { useAllProducts } from "@/store/categories";

const store = useAllProducts();

onMounted(() => {
  store.getAllProducts();
});
</script>