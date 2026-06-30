<script setup>
defineProps({
  title: String,
  subtitle: String,
  light: { type: Boolean, default: false },
})
</script>

<template>
  <div class="text-center mb-16 max-w-3xl mx-auto">
    <p class="text-brand-400 font-medium tracking-widest uppercase text-sm mb-3">
      {{ subtitle }}
    </p>
    <h2 :class="['font-display text-4xl md:text-5xl font-bold mb-6', light ? 'text-white' : 'text-white']">
      {{ title }}
    </h2>
    <div class="w-20 h-1 bg-gradient-to-r from-brand-400 to-brand-600 rounded-full mx-auto" />
    <slot />
  </div>
</template>
