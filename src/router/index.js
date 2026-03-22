import { createRouter, createWebHistory } from "vue-router";
const routes = [
  { path: "/", name: "Index", component: () => import("@/views/index.vue") },
  {
    path: "/preview",
    name: "Preview",
    component: () => import("@/views/preview.vue"),
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
