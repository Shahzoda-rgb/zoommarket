<template>
  <Transition name="modal">
    <div class="modal" v-if="props.showCart" @click.self="emit('close')">
      <div class="modal__block">
        <div class="modal_top">
          <span class="modal_title">Корзина</span>
          <span class="modal__block-close" @click="emit('close')">
            <fa icon="x"/>
          </span>
        </div>
        <div class="modal_order">
          <div v-if="cartStore.cart.length">
            <div v-for="item in cartStore.cart" :key="item.id" class="cart__item">
              <span class="title">{{ item.title }}</span>
              <div class="modal_right">
                <button @click="cartStore.decrease(item.id)">
                  <span><fa icon="minus" /></span>
                </button>
                <span class="count">{{ item.count }}</span>
                <button @click="cartStore.increase(item.id)">
                  <span><fa icon="plus" /></span>
                </button>
              </div>
            </div>
          </div>
          <p v-else class="empty">Корзина пуста</p>
        </div>
        <div class="modal_bottom" v-if="cartStore.cart.length">
          <span class="modal_title">Заказать</span>
          <span class="modal_totalprice">
            {{
              cartStore.cart.reduce((sum, p) => sum + p.price * p.count, 0)
            }}
            UZS
          </span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { useCart } from "@/store/shoppingcart";

const cartStore = useCart();

const emit = defineEmits(["close"]);

const props = defineProps({
  showCart: Boolean
})
</script>

<style lang="scss" scoped>
@mixin media($size) {
  @media (max-width: #{$size}px) {
    @content;
  }
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.35);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  &__block {
    width: 800px;
    height: 500px;
    background: var(--card-img);
    border-radius: 20px;
    border: 1px solid white;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @include media(1000) {
      width: 700px;
      height: 400px;
    }
    @include media(850) {
      width: 600px;
      height: 350px;
    }
    @include media(750) {
      width: 500px;
    }
    @include media(600) {
      width: 400px;
      height: 300px;
    }
    @include media(500) {
      width: 300px;
      height: 270px;
    }
    @include media(400) {
      width: 270px;
      height: 250px;
    }
    &-close {
      cursor: pointer;
      font-size: 18px;
      color: var(--text-color);
      @include media(1000) {
        font-size: 17px;
      }
      @include media(600) {
        font-size: 16px;
      }
    }
  }
  &_top {
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--card-bg);
    border-radius: 20px 20px 0 0;
    color: white;
    font-weight: 700;
    @include media(1000) {
      padding: 13px;
    }
    @include media(600) {
      padding: 11px;
    }
  }
  &_title {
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
  &_order {
    padding: 16px;
    flex: 1;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--text-color) transparent;
    &::-webkit-scrollbar {
        width: 6px;
    }
    &::-webkit-scrollbar-track {
        background: transparent;
    }
    &::-webkit-scrollbar-thumb {
        background-color: var(--text-color);
        border-radius: 3px;
    }
  }
  &_right {
    display: flex;
    align-items: center;
    gap: 10px;
    & button span {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-color);
    }
  }
  &_totalprice {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-color);
    @include media(500) {
      max-width: 150px;
    }
  }
  &_bottom {
    display: flex;
    justify-content: space-between;
    padding: 18px;
    background: var(--card-bg);
    border-radius: 0 0 20px 20px;
    color: white;
    font-weight: 700;
    cursor: pointer;
    @include media(1000) {
      padding: 14px;
    }
    @include media(600) {
      padding: 12px;
    }
  }
}
.cart__item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}
.title {
  font-weight: 500;
  @include media(600) {
    max-width: 170px;
  }
  @include media(500) {
    max-width: 150px;
  }
}
.count {
  background: green;
  color: white;
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 12px;
}
.empty {
  text-align: center;
  color: var(--text-color);
  margin-top: 50px;
}
.count {
  width: 30px;
  text-align: center;
  font-weight: 600;
}
.modal-enter-active {
  transition: all 0.25s ease;
}
.modal-leave-active {
  transition: all 0 ease;
}
.modal-enter-from {
  transform: scale(0.8);
  opacity: 0;
}
.modal-leave-to {
  transform: scale(0);
  opacity: 0;
}

// .modal-enter-active,
// .modal-leave-active {
//   transition: all 0.3s ease;
// }

// .modal-enter-from,
// .modal-leave-to {
//   opacity: 0;
//   transform: scale(0.8);
// }
</style>