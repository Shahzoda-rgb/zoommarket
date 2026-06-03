<template>
  <Transition name="modal">
    <div class="modal" v-if="showLikes" @click.self="emit('close')">
      <div class="modal__block" @click.stop>
        <div class="modal_top">
          <span class="modal_title">Избранное</span>
          <span class="modal__block-close" @click="emit('close')">
            <fa icon="x"/>
          </span>
        </div>
        <div class="modal_order">
          <div v-if="wishlistStore.likes.length">
            <div 
              v-for="item in wishlistStore.likes" 
              :key="item.id" 
              class="cart__item"
            >
              <span class="title">{{ item.title }}</span>
              <button @click="removeLike(item.id)" class="heart-btn">
                <fa icon="heart"/>
              </button>
            </div>
          </div>
          <p v-else class="empty">Избранное пусто</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { useWishlist } from "@/store/wishlist"

const wishlistStore = useWishlist()

const props = defineProps({
  showLikes: Boolean
})

const emit = defineEmits(["close"])

const removeLike = (id) => {
    wishlistStore.likes = wishlistStore.likes.filter(item => item.id !== id)
}
</script>

<style lang="scss">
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
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  &__block {
    width: 800px;
    height: 500px;
    background: var(--card-img);
    border-radius: 20px;
    border: 1px solid white;
    display: flex;
    flex-direction: column;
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
  &__block-close {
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
.heart-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: red;
  font-size: 18px;
}
.empty {
  text-align: center;
  color: var(--text-color);
  margin-top: 50px;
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
</style>