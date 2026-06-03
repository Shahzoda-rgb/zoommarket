<template>
  <section class="categories">
    <h1 class="section-title">CATEGORIES</h1>
    <div class="container">
      <div class="loading" v-if="store.loading">
        <div class="loading_spinner"></div>
      </div>
      <div class="categories" v-else>
        <div class="categories__cards">
          <Category v-for="cat in store.categories"
          :key="cat.name"
          :category="cat"
          @click="goToCategory(cat.name)"/>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAllProducts } from "@/store/categories";
import Category from "@/components/Category.vue";

const store = useAllProducts()
const router = useRouter()

onMounted(async () => {
  await store.getAllProducts();  
})

const goToCategory = (catName) => {
  router.push({ name: 'CategoryPage', params: { categoryName: catName } });
}
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.section-title {
  font-size: 30px;
  font-weight: 700;
  margin: 30px;
  color: var(--text-color);
  @include media(1000) {
    font-size: 26px;
    margin: 25px;
  }
  @include media(800) {
    font-size: 24px;
  }
  @include media(600) {
    font-size: 22px;
  }
  @include media(400) {
    font-size: 20px;
  }
}
.categories__cards {
  padding-bottom: 10px;
}
</style>