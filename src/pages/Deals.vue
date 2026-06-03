<template>
  <section class="deals">
    <h1 class="section-title">DEALS</h1>
    <div class="container">
      <div class="loading" v-if="product.loading">
        <div class="loading_spinner"></div>
      </div>
      <div class="product__cards" v-if="poginatedProducts.length">
        <Product
          v-for="product in poginatedProducts"
          :key="product.id"
          :product="product"
          @click="goToProduct(product.id)"
        />
      </div>
      <div class="pagination" v-if="totalPage > 1">
        <button @click="prevPage" :disabled="currentPage === 1">
          <fa icon="chevron-left"/>
        </button>
        <span>{{ currentPage }} / {{ totalPage }}</span>
        <button @click="nextPage" :disabled="currentPage === totalPage">
          <fa icon="chevron-right"/>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAllProducts } from "@/store/categories";
import Product from "@/components/Product.vue";

const product = useAllProducts();
const router = useRouter();

const currentPage = ref(1)
const perPage = 10

onMounted(() => {
  product.getAllProducts();
});

const goToProduct = (id) => {
  router.push({ name: "ProductPage", params: { id } });
};

const poginatedProducts = computed(() => {
    if (!product.deals) return [];
    const start = (currentPage.value - 1) * perPage;
    const end = start + perPage;
    return product.deals.slice(start, end);
})

const totalPage = computed(() => {
    if (!product.deals || !product.deals.length) return 1;
    return Math.ceil(product.deals.length / perPage);
})

function nextPage() {
    if (currentPage.value < totalPage.value) {
        currentPage.value++

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
}

function prevPage() {
    if (currentPage.value > 1) {
        currentPage.value--

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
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
.product__cards{
  margin: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;
  @include media(1110) {
    gap: 20px;
  }
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  & button {
    cursor: pointer;
    font-size: 30px;
    color: var(--text-color);
    @include media(600) {
        font-size: 26px;
    }
    @include media(400) {
        font-size: 24px;
    }
    &:disabled {
      opacity: 50%;
      cursor: not-allowed;
    }
  }
  & span {
    font-size: 30px;
    @include media(600) {
        font-size: 26px;
    }
    @include media(400) {
        font-size: 24px;
    }
  }
}
</style>