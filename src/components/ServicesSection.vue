<script setup>
import { services } from '../data/content.js'

defineEmits(['navigate'])
</script>

<template>
  <section id="services" class="px-8 md:px-12 lg:px-16 py-14 md:py-16">
    <h2 class="section-heading">Mes Services</h2>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="service in services"
        :key="service.title"
        class="card-dark p-7 flex flex-col hover:bg-[#2a2a36] transition-colors duration-300"
      >
        <h3 class="text-white font-bold text-base mb-3">{{ service.title }}</h3>
        <p class="text-muted text-sm leading-relaxed flex-1 mb-6">
          {{ service.description }}
        </p>
        <a
          :href="service.link"
          class="link-accent"
          @click.prevent="$emit('navigate', 'contact')"
        >
          {{ service.cta }} &gt;
        </a>
      </div>
    </div>
  </section>
</template>
