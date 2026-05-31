<template>
  <footer
    id="site-footer"
    class="w-full bg-slate-50 border-t border-slate-100 text-center py-4 mt-8"
  >
    <div class="max-w-7xl mx-auto px-6 text-sm text-slate-600">
      © {{ year }} — {{ author }}
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
const author = "Kais Sraieb";
</script>

<style scoped>
footer#site-footer {
  position: relative;
}
</style>
