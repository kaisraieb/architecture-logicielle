<template>
  <main class="w-full">
    <section class="max-w-7xl mx-auto px-6 py-12">
      <div
        class="rounded-3xl bg-linear-to-br from-sky-50 via-white to-slate-50 border border-slate-200 shadow-sm overflow-hidden"
      >
        <div
          class="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-10 items-center"
        >
          <div class="space-y-6">
            <div
              class="inline-flex items-center gap-2 rounded-full bg-sky-100 text-sky-700 px-4 py-2 text-sm font-semibold"
            >
              Énoncé du projet
            </div>
            <h1
              class="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900"
            >
              E-Shop Tunisie
            </h1>
            <p class="text-lg text-slate-600 leading-8 max-w-2xl">
              Dans le cadre de la transformation digitale du commerce de détail
              en Tunisie, le projet consiste à concevoir et déployer une
              plateforme de commerce électronique moderne, performante et
              hautement disponible. L'application doit permettre aux citoyens
              tunisiens de parcourir des articles, de passer des commandes en
              ligne et de suivre la livraison de leurs produits sur tout le
              territoire national.
            </p>

            <div class="grid sm:grid-cols-3 gap-4">
              <div
                class="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm"
              >
                <p class="text-sm text-slate-500">Client cible</p>
                <p class="text-lg font-bold text-slate-900">
                  Citoyens tunisiens
                </p>
              </div>
              <div
                class="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm"
              >
                <p class="text-sm text-slate-500">Objectif</p>
                <p class="text-lg font-bold text-slate-900">
                  Commerce en ligne
                </p>
              </div>
              <div
                class="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm"
              >
                <p class="text-sm text-slate-500">Vision</p>
                <p class="text-lg font-bold text-slate-900">
                  Évolutif et disponible
                </p>
              </div>
            </div>
          </div>

          <div class="relative">
            <img
              src="/arch.webp"
              alt="Architecture logicielle"
              class="w-full h-full min-h-80 object-cover rounded-3xl shadow-2xl border border-white"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-6 pb-12 space-y-8">
      <div class="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p
            class="text-sm font-semibold text-sky-700 uppercase tracking-[0.18em]"
          >
            Spécifications fonctionnelles
          </p>
          <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
            Les trois modules du système
          </h2>
        </div>
        <p class="text-slate-500 max-w-2xl">
          Le système s'articule autour de la gestion des utilisateurs, du
          catalogue produits et des commandes.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <article
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
        >
          <div class="text-3xl mb-4">01</div>
          <h3 class="text-xl font-bold text-slate-900">
            Gestion des utilisateurs
          </h3>
          <p class="mt-3 text-slate-600 leading-7">
            Inscription et authentification, gestion des profils, contrôle des
            accès selon le rôle client ou administrateur.
          </p>
        </article>

        <article
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
        >
          <div class="text-3xl mb-4">02</div>
          <h3 class="text-xl font-bold text-slate-900">Gestion du catalogue</h3>
          <p class="mt-3 text-slate-600 leading-7">
            Consultation publique, fiche produit détaillée, ajout, modification
            et suppression des produits ou catégories.
          </p>
        </article>

        <article
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
        >
          <div class="text-3xl mb-4">03</div>
          <h3 class="text-xl font-bold text-slate-900">
            Gestion des commandes
          </h3>
          <p class="mt-3 text-slate-600 leading-7">
            Panier d'achat, validation et paiement, suivi d'historique et état
            de commande jusqu'à la livraison.
          </p>
        </article>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-6 pb-16 space-y-8">
      <div>
        <p
          class="text-sm font-semibold text-sky-700 uppercase tracking-[0.18em]"
        >
          Solutions d'architecture
        </p>
        <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
          Du monolithe aux micro-services
        </h2>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <article class="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
          <p class="text-sky-300 font-semibold">Solution 1</p>
          <h3 class="text-2xl font-bold mt-2">Architecture monolithique</h3>
          <p class="mt-4 text-slate-300 leading-7">
            Un seul projet Symfony, une base PostgreSQL unique et un déploiement
            simple pour démarrer vite.
          </p>
        </article>

        <article
          class="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm"
        >
          <p class="text-sky-700 font-semibold">Solution 2</p>
          <h3 class="text-2xl font-bold mt-2 text-slate-900">
            Architecture SOA
          </h3>
          <p class="mt-4 text-slate-600 leading-7">
            Interface Angular autonome, API REST/JSON et séparation progressive
            des responsabilités côté serveur.
          </p>
        </article>

        <article
          class="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm"
        >
          <p class="text-sky-700 font-semibold">Solution 3</p>
          <h3 class="text-2xl font-bold mt-2 text-slate-900">Micro-services</h3>
          <p class="mt-4 text-slate-600 leading-7">
            Chaque domaine devient autonome avec sa propre base de données et sa
            communication par API ou événements.
          </p>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts"></script>
