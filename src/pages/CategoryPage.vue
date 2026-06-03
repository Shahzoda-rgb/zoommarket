<template>
  <div>
    <h1 class="category___page-title">
        {{ categoryName.charAt(0).toUpperCase() + categoryName.slice(1) }} products
    </h1>
    <div class="container">
        <div class="loading" v-if="loading">
            <div class="loading_spinner"></div>
        </div>
        <div class="products__wrap">
            <Product 
                v-for="p in poginatedProducts" 
                :key="p.id" 
                :product="p"
                @click="goToProduct(p.id)"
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
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAllProducts } from "@/store/categories";
import Product from "@/components/Product.vue";

const store = useAllProducts();
const route = useRoute();
const router = useRouter();
const categoryName = route.params.categoryName;

const loading = computed(() => store.loading);

onMounted(() => {
  store.getAllProducts();
});

const currentPage = ref(1)
const perPage = 10

const products = computed(() => store.getProductsByCategory(categoryName));

const goToProduct = (id) => {
  router.push({ name: "ProductPage", params: { id } });
};

const poginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * perPage;
    const end = start + perPage;
    return products.value.slice(start, end);
})

const totalPage = computed(() => {
    return Math.ceil(products.value.length / perPage);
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

watch(() => categoryName, () => {
    currentPage.value = 1
})
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.products__wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 30px;
    @include media(1080) {
        gap: 20px;
    }
}
.category___page-title {
    margin: 30px;
    font-size: 30px;
    font-weight: 700;
    color: var(--text-color);
    @include media(1000) {
        margin: 20px;
        font-size: 26px;
    }
    @include media(800) {
        margin: 15px;
        font-size: 24px;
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