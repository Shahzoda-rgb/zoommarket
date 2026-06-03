<template>
  <section class="product">
    <div class="products__bar">
      <h1 class="section-title">PRODUCTS</h1>
      <div class="products__search">
        <input type="text" v-model="search" 
        class="products__search-input"
        placeholder="Search...">
      </div>
      <div class="products__sort">
        <p class="products__sort-txt">Sort by:</p>
        <button class="products__sort-btn" @click="sortType = 'name'">Aa - Zz</button>
        <button class="products__sort-btn" @click="sortType = 'price'">Price</button>
        <button class="products__sort-btn" @click="sortType = 'rating'">Rating</button>
      </div>
    </div>
    <div class="container">
      <div class="loading" v-if="product.loading">
        <div class="loading_spinner"></div>
      </div>
      <div class="products" v-else>
        <div class="products__result" v-if="search && filteredProducts.length === 0">
          <p class="products__result-txt">
            <fa class="products__result-icon" icon="x"/>
            No result!
          </p>
        </div>
        <div class="product__cards">
          <Product v-for="item in poginatedProducts"
          :key="item.id"
          :product="item"
          @click="goToProduct(item.id)"
          />
        </div>
        <div class="pogination" v-if="!search">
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
  </section>
</template>

<script setup>
import { onMounted, computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useAllProducts } from "@/store/categories";
import Product from "@/components/Product.vue";

const product = useAllProducts()
const router = useRouter()
const search = ref('')
const sortType = ref(null)

const goToProduct = (id) => {
  router.push({ name: 'ProductPage', params: { id } })
}

onMounted(() => {
  product.getAllProducts()
})

const filteredProducts = computed(() => {
  let base = product.products

  if (!search.value) return base

  const query = search.value.toLowerCase()

  return base.filter(item => {
    const words = item.title.toLowerCase().split(' ')
    return words.some(word => word.startsWith(query))
  })
})

const sortedProducts = computed(() => {
  let sorted = [...filteredProducts.value]
  if (sortType.value === 'name') {
    sorted.sort((a, b) => a.title.localeCompare(b.title))
  }
  if (sortType.value === 'price') {
    sorted.sort((a, b) => a.price - b.price)
  }
  if (sortType.value === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating)
  }
  return sorted
})

const currentPage = ref(1)
const perPage = 10

const poginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * perPage;
    const end = start + perPage;
    return sortedProducts.value.slice(start, end);
})

const totalPage = computed(() => {
    return Math.ceil(sortedProducts.value.length / perPage);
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

watch(search, () => {
  product.search = search.value
})
watch(sortType, () => {
  product.sortType = sortType.value
})
watch(currentPage, () => {
  product.currentPage = currentPage.value
})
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
        margin: 20px;
        font-size: 26px;
    }
    @include media(800) {
        font-size: 24px;
    }
}
.products {
  display: flex;
  flex-direction: column;
  gap: 50px;
  &__bar {
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-top: 10px;
    @include media(1100) {
      display: flex;
      justify-content: space-between;
    }
    @include media(900) {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 20px;
    }
  }
  &__sort {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    @include media(1100) {
      gap: 10px;
    }
    @include media(400) {
      gap: 5px;
    }
    &-txt {
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 0.3px;
      @include media(1100) {
        font-size: 15px; 
        letter-spacing: 0.1px;
      }
    }
    &-btn {
      width: 100px;
      height: 40px;
      padding: 10px 15px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-color);
      background: var(--nav-bg);
      border: 1px solid var(--text-color);
      border-radius: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      @include media(1100) {
        width: 90px;
        height: 35px;
      }
      @include media(500) {
        width: 80px;
        height: 30px;
        padding: 5px 10px;
      }
    }
  }
  &__search {
    display: flex;
    justify-content: center;
    align-items: center;
    &-input {
      width: 350px;
      height: 40px;
      padding: 10px 15px;
      border-radius: 20px;
      border: 1px solid var(--text-color);
      outline: none;
      font-size: 14px;
      @include media(1100) {
        width: 300px;
        height: 35px;
      }
      @include media(500) {
        width: 280px;
        height: 30px;
        font-size: 12px;
      }
    }
  }
  &__result {
    margin-top: 100px;
    display: flex;
    justify-content: center;
    &-txt {
      font-size: 18px;
      font-weight: 500;
      letter-spacing: 0.3px;
      color: var(--text-color);
      @include media(900) {
        font-size: 17px;
      }
      @include media(800) {
        font-size: 16px;
      }
      @include media(700) {
        font-size: 15px;
      }
      @include media(600) {
        font-size: 14px;
      }
    }
    &-icon {
      font-size: 18px;
      font-weight: 500;
      color: red;
      @include media(900) {
        font-size: 17px;
      }
      @include media(800) {
        font-size: 16px;
      }
      @include media(700) {
        font-size: 15px;
      }
      @include media(600) {
        font-size: 14px;
      }
    }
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
.pogination {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 30px;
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