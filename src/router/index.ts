import isAuthenticatedGuard from "@/module/auth/guards/is-authenticated.guard";
import NotFoun404 from "@/module/common/pages/NotFoun404.vue";
import HomePage from "@/module/landing/pages/HomePage.vue";
import { createRouter, createWebHistory } from "vue-router";



const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'landing',
            component: () => import('@/module/landing/layouts/LandingLayout.vue'),
            children: [
                {
                    path: '/',
                    name: 'home',
                    component: HomePage
                },
                {
                    path: '/pricing',
                    name: 'pricing',
                    component: () => import('@/module/landing/pages/PricingPage.vue')
                },
                {
                    path: '/features',
                    name: 'features',
                    component: () => import('@/module/landing/pages/FeaturesPage.vue')
                },
                {
                    path: '/contact',
                    name: 'contact',
                    component: () => import('@/module/landing/pages/ContactPage.vue')
                },
                {
                    path: '/pokemon/:id',
                    name: 'pokemon',
                    beforeEnter: [
                        isAuthenticatedGuard
                    ],
                    props: (route) => {
                        // const id = Number(route.params.id);
                        const id = +route.params.id;

                        return isNaN(id) ? {id: 1} : {id};
                    },
                    // beforeEnter: ,
                    component: () => import('@/module/pokemons/pages/PokemonPage.vue')
                },
            ]
        },

        //Auth
        {
            path: '/auth',
            name: 'auth',
            redirect: {name: 'login'},
            component: () => import('@/module/auth/layouts/AuthLayout.vue'),
            children: [
                {
                    path: 'login',
                    name: 'login',
                    component: () => import('@/module/auth/pages/LoginPage.vue')
                },
                {
                    path: 'register',
                    name: 'register',
                    component: () => import('@/module/auth/pages/RegisterPage.vue')
                }
            ]
        },

        //Not found
        { 
            path: '/:pathMatch(.*)*', 
            name: 'NotFound', 
            component: NotFoun404
        },
    ]
});

export {
    router
}