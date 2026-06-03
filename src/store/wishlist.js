import { defineStore } from "pinia"

export const useWishlist = defineStore("wishlist", {
  state: () => ({
    likes: []
  }),

  actions: {
    toggleLike(product) {
      const exist = this.likes.find(p => p.id === product.id)

      if (exist) {
        this.likes = this.likes.filter(p => p.id !== product.id)
      } else {
        this.likes.push(product)
      }
    }
  }
})