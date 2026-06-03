<template>
    <footer>
        <div class="footer">
            <div class="container2 footer__content">
                <h3 class="footer__title">Zoom Online Market</h3>
                <div class="footer__info">
                  <div class="footer__info-cols">
                      <h4 class="footer__info-cols-title">Quick Links</h4>
                      <ul class="footer__info-cols-list">
                          <li v-for="link in links" :key="link.url">
                              <router-link :to="link.url" class="footer__info-cols-list-link">
                                  {{ link.name }}
                              </router-link>
                          </li>
                      </ul>
                  </div>
                  <div class="footer__info-cols">
                      <h4 class="footer__info-cols-title">Customer Support</h4>
                      <ul class="footer__info-cols-list">
                          <li class="footer__info-cols-list-link">Help Center</li>
                          <li class="footer__info-cols-list-link">Shipping&Delivery</li>
                          <li class="footer__info-cols-list-link">Return Policy</li>
                          <li class="footer__info-cols-list-link">Privacy Policy</li>
                          <li class="footer__info-cols-list-link">Terms&Conditions</li>
                          <li class="footer__info-cols-list-link">FAQ</li>
                      </ul>
                  </div>
                  <div class="footer__info-cols">
                      <h4 class="footer__info-cols-title">Contact</h4>
                      <ul class="footer__info-cols-list">
                          <li class="footer__info-cols-list-link">Address:</li>
                          <li class="footer__info-cols-list-link">Tashkent Uzbekistan</li>
                          <li class="footer__info-cols-list-link">Phone:</li>
                          <li class="footer__info-cols-list-link">+998 90 123 45 67</li>
                          <li class="footer__info-cols-list-link">Email:</li>
                          <li class="footer__info-cols-list-link">support@zoommarket.uz</li>
                      </ul>
                  </div>
                </div>
                <div class="footer__icons">
                    <div class="footer__icons-icon">
                        <fa :icon="['fab', 'square-instagram']"/>
                        <fa :icon="['fab', 'telegram']"/>
                        <fa :icon="['fab', 'facebook']"/>
                        <fa :icon="['fab', 'twitter']"/>
                    </div>
                    <div class="footer__icons-icon">
                        <fa :icon="['fab', 'cc-visa']"/>
                        <fa :icon="['fab', 'cc-mastercard']"/>
                    </div>
                </div>
                <p class="footer__txt">© 2026 Zoom Market. All rights reserved.</p>
            </div>
        </div>
    </footer>
</template>

<script setup>
import { reactive } from "vue";

const links = reactive([
    {name: 'Home', url: '/'},
    {name: 'Products', url: '/products'},
    {name: 'Categories', url: '/categories'},
    {name: 'Deals', url: '/deals'},
    {name: 'About', url: '/about'},
    {name: 'Contact', url: '/contact'}
])
</script>

<style lang="scss">
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.footer {
    padding: 50px 0 0;
    background: var(--bg-color);
    &__content {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 30px;
        align-items: center;
        justify-content: center;
    }
    &__title {
        text-align: center;
        margin-bottom: 10px;
        color: var(--text-color);
        font-size: 24px;
        font-weight: 700;
        @include media(920){
            font-size: 22px;
        }
        @include media(780){
            font-size: 20px;
        }
    }
    &__txt {
        color: var(--text-color);
        font-size: 18px;
        font-weight: 500;
        text-align: center;
        padding: 5px 0 20px;
        @include media(780) {
            font-size: 16px;
        }
        @include media(600) {
            font-size: 14px;
        }
    }
    &__info {
        width: 100%;
        display: flex;
        justify-content: space-around;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--text-color);
        @include media(460) {
            flex-wrap: wrap;
            gap: 40px;
            justify-content: flex-start;
        }
        &-cols {
            display: flex;
            flex-direction: column;
            gap: 10px;
            &-title {
                color: var(--text-color);
                font-size: 18px;
                font-weight: 500;
            }
            &-list {
                display: flex;
                flex-direction: column;
                gap: 5px;
                &-link {
                    color: var(--text-color);
                    font-size: 14px;
                    font-weight: 400;
                }
            }
        }
    }
    &__icons {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-around;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--text-color);
        &-icon {
            display: flex;
            gap: 10px;
            font-size: 25px;
            cursor: pointer;
            @include media(780){
                font-size: 23px;
            }
            @include media(700){
                font-size: 20px;
            }
        }
    }
}
</style>