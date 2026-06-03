import { createRouter, createWebHistory } from "vue-router";
import HomeView from '@/pages/HomeView.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: 'Home', component: HomeView},
        {path: '/products', name: 'Products', component: () => import('@/pages/Products.vue')},
        {path: '/product/:id', name: 'ProductPage', component: () => import('@/pages/ProductPage.vue')},
        {path: '/categories', name: 'Categories', component: () => import('@/pages/Categories.vue')},
        {path: '/category/:categoryName', name: 'CategoryPage', component: () => import('@/pages/CategoryPage.vue')},
        {path: '/deals', name: 'Deals', component: () => import('@/pages/Deals.vue')}
    ],
    scrollBehavior(to) {
        if(to.hash) {
            return {
                el: to.hash,
                behavior: "smooth"
            }
        }
        return { top: 0 }
    }
})
export default router