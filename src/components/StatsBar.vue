<script setup>
import { stats } from '../data/content.js'
</script>

<template>
  <section class="bg-canvas-card border-y border-canvas-border">
    <div class="grid grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(stat, i) in stats"
        :key="stat.label"
        :class="[
          'px-6 py-8 md:px-10 md:py-10 text-center',
          i < stats.length - 1 ? 'border-r border-canvas-border' : '',
          i === 1 ? 'max-lg:border-r-0' : '',
        ]"
      >
        <p class="text-3xl md:text-4xl font-bold text-accent leading-none mb-2">
          {{ stat.value }}<span class="text-2xl">{{ stat.suffix }}</span>
        </p>
        <p class="text-white text-xs md:text-sm font-medium">{{ stat.label }}</p>
      </div>
    </div>
  </section>
</template>
