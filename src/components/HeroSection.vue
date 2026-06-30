<script setup>
import { profile } from '../data/content.js'
import { useTypedText } from '../composables/useTypedText.js'

const { displayText } = useTypedText(profile.typedRoles)
</script>

<template>
  <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
    <div class="absolute inset-0">
      <img
        :src="profile.heroImage"
        alt=""
        class="hero-bg-image w-full h-full animate-hero-zoom"
        :style="{ objectPosition: profile.heroImagePosition }"
      />
      <div class="absolute inset-0 bg-black/55" />
    </div>

    <div class="relative z-10 text-center px-6">
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
        Je suis {{ profile.name }}
      </h1>
      <p class="text-xl md:text-2xl text-gray-200 h-8">
        <span>{{ displayText }}</span>
        <span class="text-primary animate-blink font-light">|</span>
      </p>
    </div>
  </section>
</template>
