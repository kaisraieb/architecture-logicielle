<template>
  <nav class="container h-16 mx-auto flex items-center justify-between">
    <!-- logo -->
    <h1 class="text-3xl text-sky-700 italic font-bold">
      Cours Architecture Logicielle
    </h1>
    <!-- links -->
    <ul class="flex items-center space-x-4">
      <li v-for="link in links">
        <router-link
          class="text-xl hover:bg-gray-600/20 py-2 px-4 rounded-2xl transition"
          :to="link.path"
          >{{ link.label }}</router-link
        >
      </li>
    </ul>
    <!-- timer -->
    <div class="border-2 border-sky-700 p-2 text-xl text-sky-700 rounded-2xl">
      <span>{{ timer.year }} - </span>
      <span>{{ timer.day < 10 ? "0" : "" }}{{ timer.day }} - </span>
      <span>{{ timer.minutes < 10 ? "0" : "" }}{{ timer.minutes }} : </span>
      <span>{{ timer.seconds < 10 ? "0" : "" }}{{ timer.seconds }}</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
import formatDateTimer from "@/composables/dateTime";
import type { NavLink, TimerNavbar } from "@/types/types";
import { onMounted, onUnmounted, ref } from "vue";

const links: NavLink[] = [
  {
    path: "/",
    label: "Acceuil",
  },
  {
    path: "/enonce",
    label: "Énoncé",
  },
  {
    path: "/solutions",
    label: "Solutions",
  },
];

const timer = ref<TimerNavbar>(formatDateTimer());

let intervalId = 0;
onMounted(() => {
  intervalId = window.setInterval(() => {
    timer.value = formatDateTimer();
  }, 1000);
});

onUnmounted(() => {
  clearInterval(intervalId);
});
</script>

<style scoped>
.router-link-active,
.router-link-exact-active {
  color: oklch(50% 0.134 242.749);
}
</style>
