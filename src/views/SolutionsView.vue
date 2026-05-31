<template>
  <main
    class="relative bg-slate-50 text-slate-900 transition duration-300"
    :class="
      selectedImage
        ? 'blur-xl scale-[0.985] saturate-75 pointer-events-none select-none'
        : ''
    "
  >
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl"
      ></div>
      <div
        class="absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl"
      ></div>
      <div
        class="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-slate-300/20 blur-3xl"
      ></div>
    </div>

    <section class="max-w-7xl mx-auto px-6 pt-10 pb-12">
      <div
        class="rounded-[2rem] border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div class="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
          <div class="p-8 md:p-12 lg:p-14 space-y-6">
            <span
              class="inline-flex items-center rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700"
            >
              Solutions du document
            </span>
            <h1
              class="max-w-3xl text-4xl md:text-5xl font-black leading-tight tracking-tight"
            >
              Les architectures d’<span class="text-sky-700"
                >E-Shop Tunisie</span
              >
              en une page claire et interactive
            </h1>
            <p class="max-w-2xl text-lg leading-8 text-slate-600">
              Cette page reprend les trois approches du PDF avec un rendu plus
              lisible : monolithe, SOA et micro-services. Chaque schéma s’ouvre
              en grand avec zoom, pour lire les détails de déploiement et
              comparer les variantes rapidement.
            </p>

            <div class="flex flex-wrap gap-3">
              <div
                v-for="metric in metrics"
                :key="metric.label"
                class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 min-w-36"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
                >
                  {{ metric.label }}
                </p>
                <p class="mt-1 text-lg font-bold text-slate-900">
                  {{ metric.value }}
                </p>
              </div>
            </div>
          </div>

          <div class="relative min-h-80 lg:min-h-full">
            <img
              :src="assetPath('arch.webp')"
              alt="Architecture logicielle"
              class="absolute inset-0 h-full w-full object-cover"
            />
            <div
              class="absolute inset-0 bg-linear-to-t from-slate-950/60 via-slate-950/20 to-transparent backdrop-blur-sm"
            ></div>
            <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
              <p class="text-sm uppercase tracking-[0.2em] text-sky-200">
                Document de cours
              </p>
              <p class="mt-2 max-w-md text-lg font-medium text-white/90">
                Des schémas simples, mais une vraie lecture d’architecture
                système, de la base unique aux services isolés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-6 pb-10">
      <div class="grid gap-6 lg:grid-cols-3">
        <article
          v-for="solution in solutionSections"
          :key="solution.title"
          class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div class="flex items-center justify-between gap-3">
            <span
              class="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700"
            >
              {{ solution.badge }}
            </span>
            <span class="text-sm text-slate-400"
              >{{ solution.items.length }} vues</span
            >
          </div>
          <h2 class="mt-4 text-2xl font-bold text-slate-900">
            {{ solution.title }}
          </h2>
          <p class="mt-3 text-slate-600 leading-7">
            {{ solution.description }}
          </p>

          <button
            v-for="item in solution.items.slice(0, 2)"
            :key="item.src"
            type="button"
            class="mt-5 block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left shadow-sm transition hover:shadow-md"
            @click="openImage(item)"
          >
            <div class="aspect-[16/10] overflow-hidden">
              <img
                :src="item.src"
                :alt="item.alt"
                class="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
            <div class="border-t border-slate-200 bg-white px-4 py-3">
              <p class="text-sm font-semibold text-slate-900">
                {{ item.title }}
              </p>
              <p class="mt-1 text-sm text-slate-500 line-clamp-2">
                {{ item.caption }}
              </p>
            </div>
          </button>
        </article>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-6 pb-16">
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700"
          >
            Galerie complète
          </p>
          <h2 class="mt-2 text-2xl md:text-3xl font-bold text-slate-900">
            Tous les diagrammes du sujet
          </h2>
        </div>
        <p class="max-w-2xl text-slate-500">
          Clique pour ouvrir le schéma en grand, puis utilise le zoom ou la
          molette pour lire les annotations.
        </p>
      </div>

      <div class="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <button
          v-for="diagram in allDiagrams"
          :key="diagram.src"
          type="button"
          class="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          @click="openImage(diagram)"
        >
          <div class="aspect-[4/3] overflow-hidden bg-slate-100">
            <img
              :src="diagram.src"
              :alt="diagram.alt"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>
          <div class="p-5">
            <div class="flex items-center justify-between gap-3">
              <h3 class="font-semibold text-slate-900">{{ diagram.title }}</h3>
              <span
                class="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-700"
                >Zoom</span
              >
            </div>
            <p class="mt-2 text-sm leading-6 text-slate-500">
              {{ diagram.caption }}
            </p>
          </div>
        </button>
      </div>
    </section>

    <teleport to="body">
      <transition name="fade">
        <div
          v-if="selectedImage"
          class="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-3xl p-3 sm:p-6"
          @click.self="closeImage"
        >
          <div
            class="mx-auto flex h-full w-full max-w-7xl flex-col overflow-hidden rounded-4xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-2xl"
          >
            <div
              class="flex flex-col gap-4 border-b border-white/15 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 class="text-lg sm:text-xl font-semibold">
                  {{ selectedImage.title }}
                </h3>
                <p class="text-sm text-slate-300">
                  Zoom actuel: {{ zoomLabel }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold text-white backdrop-blur-md"
                >
                  {{ zoomLabel }}
                </span>
                <button
                  class="rounded-full bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"
                  type="button"
                  @click="zoomOut"
                >
                  -
                </button>
                <button
                  class="rounded-full bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"
                  type="button"
                  @click="resetZoom"
                >
                  Réinitialiser
                </button>
                <button
                  class="rounded-full bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"
                  type="button"
                  @click="zoomIn"
                >
                  +
                </button>
                <button
                  class="rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-400"
                  type="button"
                  @click="closeImage"
                >
                  Fermer
                </button>
              </div>
            </div>

            <div
              class="relative flex-1 overflow-auto bg-slate-950/35"
              @wheel.prevent="handleWheel"
            >
              <div
                class="min-h-full min-w-full p-6 sm:p-10 flex items-center justify-center select-none"
                @pointerdown="startPan"
                @pointermove="movePan"
                @pointerup="endPan"
                @pointercancel="endPan"
                @pointerleave="endPan"
              >
                <img
                  draggable="false"
                  :src="selectedImage.src"
                  :alt="selectedImage.alt"
                  class="origin-center rounded-2xl shadow-2xl transition-transform duration-150"
                  :style="imageTransformStyle"
                  @dblclick="resetZoom"
                />
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

type SolutionSection = {
  badge: string;
  title: string;
  description: string;
  items: GalleryItem[];
};

function assetPath(relativePath: string) {
  return `/${relativePath.split("/").map(encodeURIComponent).join("/")}`;
}

const solutionSections: SolutionSection[] = [
  {
    badge: "Solution 1",
    title: "Architecture monolithique",
    description:
      "Un seul projet Symfony regroupe les trois modules. Les schémas montrent l’unité du code, une base PostgreSQL unique et deux options de déploiement.",
    items: [
      {
        src: assetPath("diagrams/0.png"),
        alt: "Diagramme de composants - approche monolithique",
        title: "Composants monolithiques",
        caption:
          "Toutes les briques métier vivent dans un même exécutable Symfony.",
      },
      {
        src: assetPath("diagrams/1.png"),
        alt: "Déploiement monolithique - option A",
        title: "Déploiement tout-en-un",
        caption:
          "Serveur web et base de données sur la même machine pour la simplicité.",
      },
      {
        src: assetPath("diagrams/4.png"),
        alt: "Déploiement monolithique - option B",
        title: "Déploiement séparé",
        caption:
          "Le calcul PHP est isolé du stockage PostgreSQL pour plus de stabilité.",
      },
    ],
  },
  {
    badge: "Solution 2",
    title: "Architecture SOA",
    description:
      "L’interface Angular est séparée du back-end. Le document illustre une version initiale, puis une variante plus distribuée avec API Gateway.",
    items: [
      {
        src: assetPath("diagrams/5.png"),
        alt: "SOA variante A - interface Angular et back-end unique",
        title: "SOA initiale",
        caption: "Front autonome et back-end unique exposé via une API REST.",
      },
      {
        src: assetPath("diagrams/6.png"),
        alt: "SOA variante A - déploiement co-localisé",
        title: "Serveur co-localisé",
        caption: "Le front et le back sont séparés, la base reste centralisée.",
      },
      {
        src: assetPath("diagrams/7.png"),
        alt: "SOA variante A - déploiement totalement distribué",
        title: "Trois serveurs dédiés",
        caption:
          "Chaque couche dispose de son propre serveur pour gagner en isolation.",
      },
      {
        src: assetPath("diagrams/8.png"),
        alt: "SOA variante B - back-ends découpés",
        title: "Back-ends découpés",
        caption:
          "Trois composants indépendants partagent une base de données unique.",
      },
      {
        src: assetPath("diagrams/9.png"),
        alt: "SOA variante B - déploiement hybride",
        title: "Déploiement hybride",
        caption:
          "Le front est séparé et les back-ends sont regroupés pour réduire les coûts.",
      },
      {
        src: assetPath("diagrams/10.png"),
        alt: "SOA variante B - déploiement scalé",
        title: "Déploiement scalé",
        caption:
          "L’API Gateway distribue la charge sur plusieurs instances Catalogue.",
      },
    ],
  },
  {
    badge: "Solution 3",
    title: "Architecture micro-services",
    description:
      "Chaque domaine devient totalement autonome avec ses propres données. Les schémas montrent l’isolation maximale et une version simplifiée en 3 rôles.",
    items: [
      {
        src: assetPath("diagrams/11.png"),
        alt: "Diagramme de composants - micro-services",
        title: "Composants micro-services",
        caption: "Le gateway orchestre les services sans base centrale unique.",
      },
      {
        src: assetPath("diagrams/2.png"),
        alt: "Déploiement micro-services - serveurs physiques isolés",
        title: "Serveurs isolés",
        caption: "Chaque service et chaque base ont leurs propres machines.",
      },
      {
        src: assetPath("diagrams/3.png"),
        alt: "Déploiement micro-services - serveurs de rôles simplifiés",
        title: "Serveurs de rôles",
        caption:
          "Une organisation plus compacte, mais toujours avec des bases étanches.",
      },
    ],
  },
];

const allDiagrams = solutionSections.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    section: section.title,
  })),
);

const metrics = [
  { label: "Approches", value: "3 architectures" },
  { label: "Images", value: `${allDiagrams.length} schémas` },
  { label: "Interaction", value: "Zoom + ouverture" },
];

const selectedImage = ref<GalleryItem | null>(null);
const zoom = ref(1);
const pan = ref({ x: 0, y: 0 });
const isDragging = ref(false);
const dragStart = ref({ x: 0, y: 0 });
const panStart = ref({ x: 0, y: 0 });

const zoomLabel = computed(() => `${Math.round(zoom.value * 100)}%`);

const imageTransformStyle = computed(() => ({
  transform: `translate(${pan.value.x}px, ${pan.value.y}px) scale(${zoom.value})`,
  cursor: isDragging.value ? "grabbing" : zoom.value > 1 ? "grab" : "default",
  touchAction: "none",
}));

function openImage(item: GalleryItem) {
  selectedImage.value = item;
  zoom.value = 1;
  pan.value = { x: 0, y: 0 };
}

function closeImage() {
  selectedImage.value = null;
  zoom.value = 1;
  pan.value = { x: 0, y: 0 };
  isDragging.value = false;
}

function zoomIn() {
  zoom.value = Math.min(zoom.value + 0.2, 4);
}

function zoomOut() {
  zoom.value = Math.max(zoom.value - 0.2, 0.6);
}

function resetZoom() {
  zoom.value = 1;
  pan.value = { x: 0, y: 0 };
}

function handleWheel(event: WheelEvent) {
  if (event.deltaY < 0) {
    zoomIn();
  } else {
    zoomOut();
  }
}

function startPan(event: PointerEvent) {
  if (!selectedImage.value || zoom.value <= 1) return;

  isDragging.value = true;
  dragStart.value = { x: event.clientX, y: event.clientY };
  panStart.value = { ...pan.value };

  const target = event.currentTarget as HTMLElement | null;
  target?.setPointerCapture(event.pointerId);
}

function movePan(event: PointerEvent) {
  if (!isDragging.value) return;

  const deltaX = event.clientX - dragStart.value.x;
  const deltaY = event.clientY - dragStart.value.y;

  pan.value = {
    x: panStart.value.x + deltaX,
    y: panStart.value.y + deltaY,
  };
}

function endPan(event: PointerEvent) {
  if (!isDragging.value) return;

  isDragging.value = false;
  const target = event.currentTarget as HTMLElement | null;
  target?.releasePointerCapture(event.pointerId);
}

function handleKeydown(event: KeyboardEvent) {
  if (!selectedImage.value) return;

  if (event.key === "Escape") {
    closeImage();
  }

  if (event.key === "+" || event.key === "=") {
    zoomIn();
  }

  if (event.key === "-") {
    zoomOut();
  }
}

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
