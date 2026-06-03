<template>
  <section class="about">
    <div class="container2 about__section">
      <h2 class="about__section-title">About Zoom Market</h2>
      <p class="about__section-txt">
        Zoom Market is a modern online shopping platform offering 
        quality products, fast delivery, and great prices. Our mission 
        is to make shopping simple, fast, and enjoyable for everyone.
      </p>
      <div class="about__section-cards">
        <div class="about__section-card">
          <h3 class="about__section-card-name">
            <fa class="about__section-card-name-icon" icon="star"/>
            Quality Products
          </h3>
          <p class="about__section-card-txt">
            We carefully select high-quality products from trusted brands 
            to ensure our customers always receive reliable and durable items.
          </p>
        </div>
        <div class="about__section-card">
          <h3 class="about__section-card-name">
            <fa class="about__section-card-name-icon" icon="truck"/>
            Fast Delivery
          </h3>
          <p class="about__section-card-txt">
            Our fast and reliable delivery service ensures that your 
            orders arrive safely and on time, right at your doorstep.
          </p>
        </div>
        <div class="about__section-card">
          <h3 class="about__section-card-name">
            <fa class="about__section-card-name-icon" icon="tag"/>
            Best Prices
          </h3>
          <p class="about__section-card-txt">
            We offer competitive prices and regular discounts so you 
            can enjoy great products while saving more on every purchase.
          </p>
        </div>
        <div class="about__section-card">
          <h3 class="about__section-card-name">
            <fa class="about__section-card-name-icon" icon="comments"/>
            Customer Support
          </h3>
          <p class="about__section-card-txt">
            Our friendly support team is always ready to help you with 
            any questions or issues to ensure a smooth shopping experience.
          </p>
        </div>
      </div>
      <div class="about__section-reyt">
        <div class="about__section-reyt-pr">
          <p class="about__section-reyt-num">10K+</p>
          <span>Products</span>
        </div>
        <div class="about__section-reyt-pr">
          <p class="about__section-reyt-num">5K+</p>
          <span>Clients</span>
        </div>
        <div class="about__section-reyt-pr">
          <p class="about__section-reyt-num">100+</p>
          <span>Brands</span>
        </div>
        <div class="about__section-reyt-pr">
          <p class="about__section-reyt-num">5y+</p>
          <span>Experience</span>
        </div>
        <div class="about__section-reyt-pr">
          <p class="about__section-reyt-num">24/7</p>
          <span>Support</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>

</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.about {
  margin-top: 80px;
  padding-bottom: 80px;
  background: var(--bg-color);
  &__section {
    display: flex;
    flex-direction: column;
    gap: 20px;
    justify-content: center;
    align-items: center;
    &-title {
      color: var(--text-color);
      font-size: 26px;
      font-weight: 700;
      @include media(920){
        font-size: 24px;
      }
      @include media(780){
        font-size: 22px;
      }
    }
    &-txt {
      color: var(--text-color);
      font-size: 18px;
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: 0.3px;
      text-align: center;
      @include media(920){
        font-size: 16px;
      }
      @include media(780){
        font-size: 14px;
      }
    }
    &-cards {
      margin: 40px 0 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 40px;
      @include media(920){
        gap: 30px;
      }
      @include media(780){
        gap: 20px;
      }
    }
    &-card {
      width: 400px;
      height: 180px;
      padding: 20px;
      border-radius: 10px;
      border: 2px solid var(--text-color);
      display: flex;
      justify-content: center;
      flex-direction: column;
      gap: 20px;
      cursor: pointer;
      transition: 0.3s;
      @include media(920){
        width: 340px;
      }
      @include media(780){
        width: 300px;
      }
      @include media(700){
        width: 270px;
      }
      @include media(590){
        width: 300px;
      }
      @include media(350){
        width: 270px;
      }
      &:hover {
        transform: scale(1.1);
      }
      &-name {
        display: flex;
        gap: 10px;
        font-size: 18px;
        font-weight: 700;
        color: var(--text-color);
        &-icon {
          font-size: 20px;
          color: gold;
        }
      }
      &-txt {
        font-size: 14px;
        font-weight: 400;
        letter-spacing: 0.2px;
        text-align: justify;
        color: var(--text-color);
      }
    }
    &-reyt {
      max-width: 840px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 50px;
      @include media(920){
        gap: 18px;
      }
      @include media(590){
        flex-wrap: wrap;
      }
      @include media(355){
        gap: 10px;
      }
      &-pr {
        width: 130px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        align-items: center;
        padding: 20px;
        border: 1px solid var(--text-color);
        border-radius: 10px;
        cursor: pointer;
        transition: 0.3s;
        @include media(780){
          width: 110px;
          padding: 14px;
        }
        @include media(700){
          width: 95px;
        }
        @include media(355){
          width: 90px;
        }
        &:hover {
          transform: scale(1.1);
        }
      }
    }
  }
}
</style>