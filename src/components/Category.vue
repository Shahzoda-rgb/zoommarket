<template>
  <div class="category__card" @click="$emit('click')">
    <h3 class="category__card-title">{{ category.name }}</h3>
    <p class="category__card-quantity">{{ category.count }} products</p>
  </div>
</template>

<script setup>
const props = defineProps({
    category: Object
})
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.category__card {
    margin: 40px;
    padding: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--nav-bg);
    border: 1px solid var(--text-color);
    border-radius: 15px;
    @include media(1000) {
        margin: 30px;
        padding: 20px;
    }
    @include media(600) {
        margin: 20px;
        padding: 15px;
    }
    @include media(400) {
        margin: 10px;
        padding: 15px 10px;
    }
    &-title {
        font-size: 20px;
        font-weight: 700;
        color: var(--text-color);
        @include media(1000) {
            font-size: 18px;
        }
        @include media(600) {
            font-size: 16px;
        }
    }
    &-quantity {
        font-size: 16px;
        font-weight: 500;
        color: var(--text-color);
        @include media(1000) {
            font-size: 16px;
        }
        @include media(600) {
            font-size: 14px;
        }
    }
}
</style>