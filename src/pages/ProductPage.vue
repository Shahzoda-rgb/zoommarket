<template>
  <div v-if="product">
    <h1 class="section-title">Product - {{ product.title }}</h1>
    <div class="loading" v-if="loading">
        <div class="loading_spinner"></div>
      </div>
    <div class="product__page" v-else>
      <div class="product__page-about">
        <div class="product__page-img">
          <img v-lazy="product.thumbnail" alt="">
        </div>
        <div class="product__page-info">
          <div class="product__page-name">
            <p class="product__page-name-brand">{{ product.brand }} {{ product.category }}</p>
            <p class="product__page-name-tags">{{ product.tags[0] }} {{ product.tags[1] }}</p>
            <p class="product__page-name-desc">{{ product.description }}</p>
          </div>
          <div class="product__page-price">
            <p><span>Price:</span> {{ product.price }}</p>
            <p><span>Discount:</span> {{ Math.round(product.discountPercentage) }}%</p>
            <p><span>Rating:</span> {{ Math.round(product.rating) }}
              <span v-for="i in 5" :key="i">
                <fa class="product__card-rating-icon" 
                :icon="i <= Math.round(product.rating) ? 'star' : ['far', 'star']"/>
              </span>
            </p>
            <p><span>Warranty:</span> {{ product.warrantyInformation }}</p>
            <p>{{ product.shippingInformation }}</p>
          </div>
          <div class="product__page-stock">
            <p>{{ product.availabilityStatus }}: {{ product.stock }}</p>
          </div>
          <div class="product__page-size">
            <p><span>Size:</span> {{ Math.round(product.dimensions.width) }} x 
              {{ Math.round(product.dimensions.height) }} x 
              {{ Math.round(product.dimensions.depth) }}</p>
            <p><span>Weight:</span> {{ Math.round(product.weight) }}</p>
          </div>
        </div>
      </div>
      <div class="product__page-bottom">
        <div class="product__page-review">
          <div class="product__page-review-info">
            <p>{{ product.reviews[0].comment }}</p>
            <p>{{ product.reviews[0].date }}</p>
            <p>{{ product.reviews[0].rating }}</p>
            <p>{{ product.reviews[0].reviewerName }}</p>
            <p>{{ product.reviews[0].reviewerEmail }}</p>
          </div>
          <div class="product__page-review-info">
            <p>{{ product.reviews[1].comment }}</p>
            <p>{{ product.reviews[1].date }}</p>
            <p>{{ product.reviews[1].rating }}</p>
            <p>{{ product.reviews[1].reviewerName }}</p>
            <p>{{ product.reviews[1].reviewerEmail }}</p>
          </div>
          <div class="product__page-review-info">
            <p>{{ product.reviews[2].comment }}</p>
            <p>{{ product.reviews[2].date }}</p>
            <p>{{ product.reviews[2].rating }}</p>
            <p>{{ product.reviews[2].reviewerName }}</p>
            <p>{{ product.reviews[2].reviewerEmail }}</p>
          </div>
        </div>
        <div class="product__page-important">
          <img v-lazy="product.meta.qrCode" alt="">
          <div class="product__page-important-info">
            <p>{{ product.meta.barcode }}</p>
            <p>{{ product.meta.createdAt }}</p>
            <p>{{ product.meta.updatedAt }}</p>
            <p>{{ product.sku }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { computed, onMounted } from "vue";
import { useAllProducts } from "@/store/categories";

const route = useRoute();
const store = useAllProducts();

const productId = Number(route.params.id);

const loading = computed(() => store.loading);

onMounted(() => {
  store.getAllProducts();
});

const product = computed(() => {
  return store.products.find(p => p.id === productId);
});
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
        margin: 15px;
        font-size: 24px;
    }
}
.product__page {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  &-about {
    display: flex;
    gap: 50px;
    @include media(1100) {
      gap: 20px;
    }
    @include media(950) {
      gap: 15px;
    }
    @include media(700) {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
  }
  &-img {
    padding: 20px;
    border-radius: 15px;
    border: 1px solid var(--text-color);
    background: var(--nav-bg);
    @include media(1100) {
      padding: 15px;
    }
    @include media(950) {
      padding: 10px;
    }
    @include media(800) {
      padding: 0;
    }
  }
  &-info {
    display: flex;
    justify-content: center;
    flex-direction: column;
  }
  &-name {
    max-width: 400px;
    width: 100%;
    padding-bottom: 10px;
    @include media(950) {
      max-width: 380px;
    }
    @include media(800) {
      max-width: 350px;
    }
    @include media(600) {
      max-width: 330px;
    }
    @include media(400) {
      max-width: 300px;
    }
    &-brand {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.2px;
      color: var(--text-color);
      @include media(950) {
        font-size: 22px;
      }
    }
    &-tags {
      font-size: 16px;
      font-weight: 400;
      letter-spacing: 0.2px;
      color: var(--text-color);
      padding-bottom: 10px;
      @include media(950) {
        font-size: 14px;
      }
    }
    &-desc {
      font-size: 18px;
      font-weight: 400;
      letter-spacing: 0.2px;
      color: var(--text-color);
      @include media(950) {
        font-size: 16px;
      }
    }
  }
  &-price {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  &-stock {
    display: flex;
    gap: 20px;
    padding-bottom: 10px;
  }
  &-size {
    display: flex;
    flex-direction: column;
  }
  &-bottom {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
  }
  &-review {
    display: flex;
    gap: 30px;
    margin-top: 30px;
    @include media(1100) {
      gap: 20px;
    }
    @include media(950) {
      gap: 15px;
    }
    @include media(880) {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
    }
    &-info {
      max-width: 300px;
      width: 100%;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      grid-template: 10px;
      border-radius: 15px;
      border: 1px solid var(--text-color);
      background: var(--nav-bg);
      @include media(950) {
        gap: 5px;
        padding: 15px;
        max-width: 280px;
      }
    }
  }
  &-important {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
    @include media(950) {
      gap: 20px;
    }
    @include media(700) {
      gap: 10px;
    }
    @include media(400) {
      gap: 5px;
    }
    & img {
      width: 200px;
      height: 200px;
      @include media(950) {
        width: 160px;
        height: 160px;
      }
      @include media(700) {
        width: 130px;
        height: 130px;
      }
      @include media(400) {
        width: 100px;
        height: 100px;
      }
    }
    &-info {
      padding-top: 30px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 20px;
      @include media(950) {
        gap: 10px;
      }
      @include media(700) {
        gap: 5px;
        padding-top: 20px;
      }
      @include media(400) {
        padding-top: 10px;
      }
    }
  }
}
p span {
  font-weight: bold;
}
</style>