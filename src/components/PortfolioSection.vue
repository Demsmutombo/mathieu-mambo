<script setup>
import { ref, computed } from 'vue'
import { portfolioItems, portfolioFilters, portfolioIntro } from '../data/content.js'
import LightboxModal from './LightboxModal.vue'

const filters = portfolioFilters
const activeFilter = ref('all')
const lightboxImage = ref(null)

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') return portfolioItems
  return portfolioItems.filter(item => item.category === activeFilter.value)
})

function openLightbox(src) {
  lightboxImage.value = src
}

function closeLightbox() {
  lightboxImage.value = null
}
</script>

<template>
  <section id="portfolio" class="section-white border-t border-gray-100 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-6">
      <h2 class="section-title">Portfolio</h2>
      <div class="section-title-line" />
      <p class="text-center text-theme-body text-sm max-w-4xl mx-auto mb-10 leading-relaxed">
        {{ portfolioIntro }}
      </p>

      <ul class="flex flex-wrap justify-center gap-6 mb-10 list-none">
        <li v-for="filter in filters" :key="filter.id">
          <button
            :class="[
              'text-sm font-semibold uppercase tracking-wide transition-colors',
              activeFilter === filter.id
                ? 'text-primary'
                : 'text-theme-heading hover:text-primary',
            ]"
            @click="activeFilter = filter.id"
          >
            {{ filter.label }}
          </button>
        </li>
      </ul>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="group relative overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800 aspect-[4/3]"
          @click="openLightbox(item.full)"
        >
          <img
            :src="item.thumb"
            :alt="item.label"
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer-when-downgrade"
            class="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors" />
        </div>
      </div>
    </div>

    <LightboxModal :src="lightboxImage" @close="closeLightbox" />
  </section>
</template>
