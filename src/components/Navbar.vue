<template>
  <nav class="nav">
      <div class="container2 nav__content">
        <router-link to="/" class="nav__content-logo">
            <fa icon="cart-shopping" class="nav__content-logo-icon"/>
            <span>zoom market</span>
        </router-link>
        <div class="nav__content-menu" :class="{active: burger}" @click="burger = !burger">
            <span></span>
        </div>
        <ul class="nav__content-list" :class="{active: burger}">
            <li v-for="link in links" :key="link.url" @click="burger = false"> 
                <router-link
                :to="link.url" 
                class="nav__content-link">
                    {{ link.name }}
                </router-link>
            </li>
        </ul>
        <div class="nav__content-btns">
            <button class="nav__content-btns-icon"  @click="showCart = true">
                <fa icon="shopping-cart"/>
                <span v-if="cartStore.totalCount" class="badgee">
                    {{ cartStore.totalCount }}
                </span>
            </button>
            <button class="nav__content-btns-icon" @click="showLikes = true"
            :style="{ color: wishlistStore.likes.length ? 'red' : '' }">
                <fa :icon="['fas', 'heart']"/>
            </button>
        </div>
        <CartModal :showCart="showCart" @close="showCart = false"/>
        <LikeModal :showLikes="showLikes" @close="showLikes = false"/>
        <button @click="switchTheme" class="nav__content-moon">
            <span v-if="isDarkMode"><fa icon="lightbulb"/></span>
            <span v-else><fa icon="moon"/></span>
        </button>
    </div>
  </nav>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { useCart } from "@/store/shoppingcart"
import { useWishlist } from "@/store/wishlist"
import CartModal from "@/components/CartModal.vue";
import LikeModal from "@/components/LikeModal.vue";

const burger = ref(false)

const cartStore = useCart()
const wishlistStore = useWishlist()

const showCart = ref(false)
const showLikes = ref(false)

const isDarkMode = ref(false)

onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme) {
    isDarkMode.value = savedTheme === 'dark';
    updateBodyClass();
  }
});

const switchTheme = () => {
    isDarkMode.value = !isDarkMode.value;
    localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light');
    updateBodyClass();
}

const updateBodyClass = () => {
  if(isDarkMode.value){
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

const links = reactive([
    {name: 'Home', url: '/', type: 'route'},
    {name: 'Products', url: '/products', type: 'route'},
    {name: 'Categories', url: '/categories', type: 'route'},
    {name: 'Deals', url: '/deals', type: 'route'},
    {name: 'About', url: '/#about', type: 'scroll'},
    {name: 'Contact', url: '/#contact', type: 'scroll'}
])
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.nav {
    position: fixed;
    z-index: 999;
    top: 0;
    left: 0;
    width: 100%;
    height: 80px;
    border-bottom: 1px solid var(--text-color);
    background: var(--nav-bg);
    &__content {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        &-menu{
            display: none;
            position: relative;
            width: 26px;
            height: 19px;
            z-index: 3;
            @include media(550) {
                width: 22px;
            }
            &.active span{
                transform: scale(0);
            }
            &.active::before{
                transform: rotate(45deg);
                top: 9px;
            }
            &.active::after{
                transform: rotate(-45deg);
                bottom: 9px;
            }
            @include media(830){
                display: block;
            }
            &::before,
            &::after{
                content: '';
                background-color: var(--text-color);
                position: absolute;
                width: 100%;
                height: 2px;
                left: 0;
                transition: .2s;
            }
            &::before{
                top: 0;
            }
            &::after{
                bottom: 0;
            }
            & span{
                width: 100%;
                height: 2px;
                background-color: var(--text-color);
                position: absolute;
                top: 9px;
                transition: .3s;
            }
        }
        &-logo {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 5px;
            cursor: pointer;
            @include media(550) {
                gap: 2px;
            }
            &-icon {
                color: var(--text-color);
                font-size: 25px;
                @include media(950) {
                    font-size: 22px;
                }
                @include media(550) {
                    font-size: 20px;
                }
            }
            & span {
                color: var(--text-color);
                // font-family: 'Inter';
                font-weight: 700;
                font-size: 26px;
                @include media(950) {
                    font-size: 23px;
                }
                @include media(550) {
                    font-size: 21px;
                }
            }
        }
        &-list {
            display: flex;
            gap: 10px;
            @include media(1000) {
                gap: 5px;
            }
            @include media(830){
                position: fixed;
                left: 0;
                top: 0;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                gap: 30px;
                width: 100%;
                height: 100%;
                z-index: 2;
                background: var(--nav-bg);
                padding: 15px;
                visibility: hidden;
                transform: translateY(-100%);
                transition: .3s;
                &.active{
                    visibility: visible;
                    transform: translateY(0);
                }
            }
        }
        &-link {
            padding: 10px;
            color: var(--text-color);
            font-size: 20px;
            font-weight: 500;
            transition: 0.5s;
            cursor: pointer;
            @include media(1000) {
                padding: 5px;
            }
            @include media(1000) {
                font-size: 18px;
            }
            &:hover {
                border-bottom: 1px solid var(--text-color);
            }
        }
        &-btns {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 15px;
            @include media(1000) {
                gap: 10px;
            }
            @include media(550) {
                gap: 5px;
            }
            &-icon {
                position: relative;
                font-size: 20px;
                color: var(--text-color);
                @include media(950) {
                    font-size: 18px;
                }
                @include media(650) {
                    font-size: 16px;
                }
            }
        }
        &-moon {
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 22px;
            padding: 10px;
            border-radius: 50%;
            border: 1px solid var(--text-color);
            cursor: pointer;
            transition: 0.3s;
            @include media(950) {
                font-size: 20px;
            }
            @include media(600) {
                font-size: 18px;
                padding: 8px;
            }
            @include media(500) {
                font-size: 16px;
                padding: 6px;
            }
            @include media(400) {
                font-size: 15px;
            }
            &:hover {
              transform: rotate(20deg);
            }
            & span {
                color: var(--text-color);
            }
        }
    }
}
.badgee {
    width: 20px;
    height: 20px;
    position: absolute;
    top: -10px;
    left: 15px;
    background: green;
    color: white;
    font-size: 12px;
    border-radius: 50%;
    padding: 2px 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    @include media(950) {
        width: 18px;
        height: 18px;
    }
    @include media(650) {
        width: 16px;
        height: 16px;
    }
}
</style>