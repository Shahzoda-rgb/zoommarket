<template>
  <section class="contact">
    <div class="container2 contact__section">
      <h2 class="contact__section-title">Contact Us</h2>
      <p class="contact__section-txt">
        Have questions or need help? Our team is always ready 
        to assist you. Feel free to contact us anytime.
      </p>
      <div class="contact__section-form">
        <div class="contact__section-info">
          <div class="contact__section-inner">
            <h4 class="contact__section-name">
              <fa class="contact__section-icon" icon="location-dot"/>
              Address
            </h4>
            <span>Tashkent Uzbekistan</span>
          </div>
          <div class="contact__section-inner">
            <h4 class="contact__section-name">
              <fa class="contact__section-icon" icon="phone"/>
              Phone
            </h4>
            <span>+998 90 123 45 67</span>
          </div>
          <div class="contact__section-inner">
            <h4 class="contact__section-name">
              <fa class="contact__section-icon" icon="envelope"/>
              Email
            </h4>
            <span>support@zoommarket.uz</span>
          </div>
          <div class="contact__section-inner">
            <h4 class="contact__section-name">
              <fa class="contact__section-icon" icon="clock"/>
              Working Hours
            </h4>
            <span>Mon – Sat: 9:00 – 18:00</span>
          </div>
        </div>
        <div class="contact__section-info">
          <div class="contact__section-inner">
            <fa class="contact__section-icon" :icon="['fab', 'telegram']"/>
            <span>t.me/zoommarket_</span>
          </div>
          <div class="contact__section-inner">
            <fa class="contact__section-icon" :icon="['fab', 'square-instagram']"/>
            <span>instagram.com/zoommarket_</span>
          </div>
          <div class="contact__section-inner">
            <fa class="contact__section-icon" :icon="['fab', 'facebook']"/>
            <span>facebook.com/zoommarket_</span>
          </div>
          <div class="contact__section-inner">
            <fa class="contact__section-icon" :icon="['fab', 'twitter']"/>
            <span>twitter.com/zoommarket_</span>
          </div>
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
.contact {
  margin-top: 80px;
  padding-bottom: 80px;
  background: var(--bg-color);
  &__section {
    display: flex;
    flex-direction: column;
    gap: 30px;
    align-items: center;
    justify-content: center;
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
      letter-spacing: 0.2px;
      text-align: center;
      @include media(920){
        font-size: 16px;
      }
      @include media(780){
        font-size: 14px;
      }
    }
    &-form {
      width: 100%;
      margin: 20px 0;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      @include media(650){
        display: flex;
        justify-content: flex-start;
        flex-wrap: wrap;
        gap: 20px;
        margin-left: 20px;
      }
      @include media(380) {
        margin-left: 0;
      }
    }
    &-info {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    &-inner {
      display: flex;
      gap: 10px;
      cursor: pointer;
      & span {
        font-size: 16px;
        font-weight: 400;
        letter-spacing: 0.2px;
        color: var(--text-color);
      }
    }
    &-name {
      display: flex;
      gap: 10px;
      font-size: 18px;
      font-weight: 700;
      color: var(--text-color);
      @include media(500) {
        font-size: 16px;
        gap: 5px;
      }
      @include media(400) {
        font-size: 14px;
      }
    }
    &-icon {
      font-size: 20px;
      color: var(--text-color);
      transition: 0.3s;
      &:hover {
        transform: scale(1.2);
      }
    }
  }
}
</style>