import { defineStore } from "pinia";
import axios from "axios";

export const useAllProducts = defineStore('useAllProducts', {
    state: () => ({
        products: [],
        categories: [],
        loading: false
    }),
    actions: {
        async getAllProducts() {
            try {
                this.loading = true
                const res = await axios.get(`https://dummyjson.com/products?limit=194`);
                
                this.products = res.data.products;

                const categoriesSet = new Set(this.products.map(p => p.category));
                this.categories = Array.from(categoriesSet).map(cat => {
                    const count = this.products.filter(p => p.category === cat).length;
                    return { name: cat, count };
                });
                
            } catch (error) {
                console.error(error);
            } finally {
                this.loading = false
            }
        },
        getProductsByCategory(catName) {
            return this.products.filter(p => p.category === catName);
        }
    },
    getters: {
        deals: (state) => {
            return state.products
                .filter(item => item.discountPercentage > 10)
                .sort((a, b) => b.discountPercentage - a.discountPercentage);
        }
    }
})