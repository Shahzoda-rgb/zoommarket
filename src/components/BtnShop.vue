<template>
  <div class="btns">
    <router-link to="/products" class="btnShop">
      <span>Shop Now</span>
    </router-link>
    <router-link to="/categories" class="btnShop">
      <span>View Categories</span>
    </router-link>
    <router-link to="/deals" class="btnShop">
      <span>Hot Deals</span>
    </router-link>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.btns {
  display: flex;
  gap: 30px;
  @include media(1000) {
    gap: 20px;
  }
  @include media(600) {
    gap: 10px;
  }
  @include media(350) {
    gap: 5px;
  }
}
.btnShop {
    padding: 15px 20px;
    margin: 20px 0;
    border-radius: 10px;
    background: green;
    display: flex;
    align-items: center;
    justify-content: center;
    @include media(1000) {
      padding: 10px 15px;
      margin: 10px 0;
    }
    @include media(600) {
      padding: 5px 10px;
    }
    & span {
        color: #fff;
        font-size: 20px;
        font-weight: 400;
        line-height: 1.2;
        @include media(1000) {
          font-size: 18px;
        }
        @include media(600) {
          font-size: 16px;
        }
        @include media(350) {
          font-size: 14px;
        }
    }
}
</style>