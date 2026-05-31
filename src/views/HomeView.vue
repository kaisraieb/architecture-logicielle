<template>
  <div class="w-full flex items-center max-h-screen h-[calc(100vh-149px)]">
    <section class="max-w-7xl mx-auto px-6 py-16 w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <!-- left: text -->
        <div class="space-y-6">
          <h1 class="text-4xl md:text-5xl font-extrabold leading-tight">
            Cours d'Architecture Logicielle
          </h1>
          <p class="text-lg text-slate-600">
            Dans le cadre de la transformation digitale du commerce de détail en
            Tunisie, le projet « E-Shop Tunisie » consiste à concevoir et
            déployer une plateforme de commerce électronique moderne,
            performante et hautement disponible. L'application doit permettre
            aux citoyens tunisiens de parcourir des articles, de passer des
            commandes en ligne et de suivre la livraison de leurs produits sur
            tout le territoire national.
          </p>

          <div class="flex flex-col sm:flex-row gap-3">
            <router-link
              to="/enonce"
              class="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold px-5 py-3 rounded-lg shadow"
            >
              Commencer
            </router-link>
            <router-link
              to="/solutions"
              class="inline-block border border-slate-200 text-slate-700 px-5 py-3 rounded-lg hover:bg-slate-50"
            >
              Voir les solutions
            </router-link>
          </div>
        </div>

        <!-- right: image -->
        <div class="flex justify-center md:justify-end">
          <img
            src="/arch.webp"
            alt="Architecture logicielle"
            class="w-full max-w-md rounded-2xl shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts"></script>
