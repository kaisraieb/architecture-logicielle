import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: () => import("@/views/HomeView.vue"),
    },
    {
      path: "/enonce",
      component: () => import("../views/EnonceView.vue"),
    },
    {
      path: "/solutions",
      component: () => import("../views/SolutionsView.vue"),
    },
  ],
});

export default router;
