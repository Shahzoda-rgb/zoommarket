<template>
  <div class="product__card" @click="$emit('click')">
    <div class="product__card-image">
        <img v-lazy="product.images[0]" alt="" class="product__card-img">
        <span>{{ product.brand }}</span>
        <div class="product__card-btns">
            <button class="product__card-btns-icon" @click.stop="cartStore.addToCart(product)">
                <fa icon="shopping-cart"/>
                <span v-if="getCount(product.id)" class="badge">
                    {{ getCount(product.id) }}
                </span>
            </button>
            <button class="product__card-btns-icon" @click.stop="wishlistStore.toggleLike(product)">
                <fa :icon="isLiked(product.id) ? ['fas','heart'] : ['far','heart']"
                    :style="{ color: isLiked(product.id) ? 'red' : '' }"
                />
            </button>
        </div>
    </div>
    <span class="product__card-category">{{ product.category }}</span>
    <h3 class="product__card-name">
        {{ product.title }} 
    </h3>
    <p class="product__card-desc">{{ product.description.split(' ').slice(0,9).join(' ') }}...</p>
    <div class="product__card-cost">
        <p class="product__card-price">{{ product.price }}USD</p>
        <span class="product__card-discount">-{{ Math.round(product.discountPercentage) }}%</span>
    </div>
    <div class="product__card-rating">
        <span v-for="i in 5" :key="i">
            <fa class="product__card-rating-icon" 
            :icon="i <= Math.round(product.rating) ? 'star' : ['far', 'star']"/>
        </span>
    </div>
  </div>
</template>

<script setup>
import { useCart } from "@/store/shoppingcart"
import { useWishlist } from "@/store/wishlist"

const cartStore = useCart()
const wishlistStore = useWishlist()

const getCount = (id) => {
  const item = cartStore.cart.find(p => p.id === id)
  return item ? item.count : 0
}

const isLiked = (id) => {
  return wishlistStore.likes.some(p => p.id === id)
}

const props = defineProps({
    product: Object
})
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.product__card {
    position: relative;
    cursor: pointer;
    width: 240px;
    height: 400px;
    padding: 15px;
    border-radius: 20px;
    border: 1px solid var(--text-color);
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: var(--card-bg);
    @include media(830) {
        width: 220px;
        height: 380px;
        gap: 7px;
    }
    @include media(760) {
        width: 200px;
        height: 345px;
        gap: 5px;
    }
    &-image {
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        & span {
            position: absolute;
            right: 10px;
            bottom: 3px;
            font-size: 12px;
            font-weight: 500;
        }
    }
    &-img {
        width: 200px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 15px 15px 0 0;
        background: var(--card-img);
        @include media(830) {
            width: 180px;
        }
        @include media(760) {
            width: 160px;
        }
    }
    &-btns {
        position: absolute;
        top: 25px;
        right: 10px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        &-icon {
            font-size: 22px;
            color: var(--text-color);
            position: relative;
            @include media(760) {
                font-size: 20px;
            }
        }
    }
    &-category {
        position: absolute;
        top: 10px;
        right: 10px;
        font-size: 12px;
        font-weight: 500;
        padding: 3px 8px;
        border-radius: 10px;
        background: var(--category-bg);
    }
    &-name {
        font-size: 18px;
        font-weight: 700;
        @include media(760) {
            font-size: 17px;
        }
    }
    &-desc {
        font-size: 14px;
        font-weight: 400;
        text-align: justify;
        @include media(760) {
            font-size: 13px;
        }
    }
    &-cost {
        display: flex;
        justify-content: space-around;
        align-items: center;
    }
    &-price {
        font-size: 16px;
        font-weight: 700;
        @include media(760) {
            font-size: 15px;
        }
    }
    &-discount {
        font-size: 14px;
        font-weight: 500;
        @include media(760) {
            font-size: 13px;
        }
    }
    &-rating {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        &-icon {
            font-size: 20px;
            color: gold;
            @include media(760) {
            font-size: 18px;
        }
        }
    }
}

.badge {
    width: 18px;
    height: 18px;
    position: absolute;
    top: -10px;
    left: 15px;
    background: green;
    color: white;
    font-size: 10px;
    border-radius: 50%;
    padding: 2px 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    @include media(760) {
        width: 16px;
        height: 16px;
    }
}
</style>