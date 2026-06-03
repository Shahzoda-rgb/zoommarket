<template>
  <section class="hero">
    <div class="hero__content">
      <div
        v-for="(pair, index) in productPairs"
        :key="index"
        class="hero__slide"
        :class="{ active: index === currentIndex }"
      >
        <div class="hero__slide-pair">
          <div v-for="(product) in pair" :key="product.id" class="hero__slide-item">
            <img v-lazy="product.thumbnail" alt="" class="hero__slide-img" />
            <div class="hero__slide-info">
              <h2>{{ product.title }}</h2>
              <p>{{ product.price }} USD</p>
              <span>{{ Math.round(product.discountPercentage) }}% OFF</span>
            </div>
          </div>
        </div>

        <div class="hero__slide-line">
          <div
            class="hero__slide-line-progress"
            :style="{ width: index === currentIndex ? lineProgress + '%' : '0%' }"
          ></div>
        </div>
      </div>
    </div>

    <div class="hero__section">
      <h1 class="hero__section-title">Shop Smart. Live Better.</h1>
      <p class="hero__section-txt">
        Discover quality products at the best prices with fast delivery.
      </p>
      <span>Click. Shop. Enjoy.</span>
      <BtnShop />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';
import BtnShop from '@/components/BtnShop.vue';

const props = defineProps({
  products: { type: Array, required: true }
});

const currentIndex = ref(0);
const lineProgress = ref(0);
let interval = null;
let lineInterval = null;

const productPairs = computed(() => {
  const pairs = [];
  for (let i = 0; i < props.products.length; i += 2) {
    pairs.push(props.products.slice(i, i + 2));
  }
  return pairs;
});

watch(
  () => props.products,
  (newProducts) => {
    if (newProducts.length) startSlide();
  },
  { immediate: true }
);

onUnmounted(() => {
  clearInterval(interval);
  clearInterval(lineInterval);
});

function startSlide() {
  updateLine();
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % productPairs.value.length;
    lineProgress.value = 0;
    updateLine();
  }, 10000);
}

function updateLine() {
  clearInterval(lineInterval);
  lineInterval = setInterval(() => {
    if (lineProgress.value >= 100) clearInterval(lineInterval);
    else lineProgress.value += 1;
  }, 100);
}
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
  &__content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  &__slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 1s ease;
    display: flex;
    &.active {
      opacity: 1;
    }
    &-pair {
      display: flex;
      justify-content: space-between;
      width: 100%;
      height: 100%;
    }
    &-item {
      width: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    &-img {
      width: 190px;
      height: 190px;
      width: 50%;
      height: 70%;
      object-fit: cover;
      @include media(1000) {
        width: 180px;
        height: 180px;
      }
    }
    &-info {
      height: 30%;
      padding: 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: #fff;
      h2 {
        font-size: 20px;
        font-weight: 500;
        @include media(1000) {
          font-size: 18px;
          margin-top: 50px;
        }
        @include media(600) {
          font-size: 16px;
          margin-top: 50px;
        }
      }
      p {
        font-size: 18px;
        @include media(1000) {
          font-size: 16px;
        }
        @include media(600) {
          font-size: 14px;
        }
      }
      span {
        font-size: 16px;
        color: #ffcc00;
        font-weight: 500;
        @include media(1000) {
          font-size: 14px;
        }
      }
    }
    &-line {
      position: absolute;
      bottom: 10px;
      left: 0;
      width: 100%;
      height: 4px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 2px;
      &-progress {
        height: 100%;
        background: #ffcc00;
        width: 0%;
        border-radius: 2px;
        transition: width 0.1s linear;
      }
    }
  }
  &__section {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    color: #fff;
    z-index: 10;
    &-title {
      font-size: 36px;
      font-weight: 700;
      @include media(1000) {
        font-size: 32px;
      }
      @include media(600) {
        font-size: 28px;
      }
      @include media(430) {
        font-size: 26px;
      }
      @include media(350) {
        font-size: 24px;
      }
    }
    &-txt {
      text-align: center;
      font-size: 22px;
      font-weight: 500;
      margin: 0 20px;
      @include media(1000) {
        font-size: 20px;
      }
      @include media(600) {
        font-size: 18px;
      }
      @include media(500) {
        font-size: 17px;
      }
    }
    span {
      font-size: 20px;
      font-weight: 400;
      @include media(1000) {
        font-size: 18px;
      }
      @include media(600) {
        font-size: 16px;
      }
    }
  }
}
</style>