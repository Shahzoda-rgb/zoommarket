import { defineStore } from "pinia"

export const useCart = defineStore("cart", {
    state: () => ({
        cart: []
    }),
    getters: {
        totalCount: (state) =>
            state.cart.reduce((sum, p) => sum + p.count, 0)
    },
    actions: {
        addToCart(product) {
            const exist = this.cart.find(p => p.id === product.id)
            if (exist) {
                exist.count++
            } else {
                this.cart.push({ ...product, count: 1 })
            }
        },
        increase(id) {
            const item = this.cart.find(p => p.id === id)
            if (item) item.count++
        },
        decrease(id) {
            const item = this.cart.find(p => p.id === id)
            if (item) {
                item.count--
                if (item.count <= 0) {
                    this.cart = this.cart.filter(p => p.id !== id)
                }
            }
        }
    }
})