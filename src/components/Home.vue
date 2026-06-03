<template>
  <section class="home">
    <HomeHero :products="topDeals" />
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useAllProducts } from "@/store/categories";
import HomeHero from '@/components/HomeHero.vue';

const store = useAllProducts();

onMounted(async () => {
  await store.getAllProducts();
});

const topDeals = computed(() => store.deals ? store.deals.slice(0, 20) : []);
</script>

<style lang="scss">
.home {
  background-color: rgba(117, 144, 169, 0.8);
}
</style>