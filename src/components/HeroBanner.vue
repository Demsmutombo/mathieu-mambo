<script setup>
import { profile } from '../data/content.js'
import { useTypedText } from '../composables/useTypedText.js'

const { displayText } = useTypedText(profile.typedRoles)

defineEmits(['navigate'])
</script>

<template>
  <section id="hero" class="relative min-h-[420px] md:min-h-[480px] overflow-hidden">
    <div class="absolute inset-0">
      <img
        :src="profile.heroImage"
        alt=""
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
    </div>

    <div class="relative z-10 flex items-center min-h-[420px] md:min-h-[480px] px-8 md:px-12 lg:px-16">
      <div class="flex-1 max-w-xl py-12">
        <h2 class="text-3xl md:text-4xl lg:text-[42px] font-bold text-white leading-tight mb-4">
          {{ profile.heroTitle }}
        </h2>
        <p class="text-muted text-sm md:text-base mb-6 font-mono">
          <code class="text-muted">
            &lt;code&gt; Je construis {{ displayText }}<span class="text-accent animate-blink">|</span> &lt;/code&gt;
          </code>
        </p>
        <a
          href="#services"
          class="btn-accent"
          @click.prevent="$emit('navigate', 'services')"
        >
          EXPLORER
        </a>
      </div>

      <div class="hidden md:block absolute right-8 lg:right-16 bottom-0 w-[280px] lg:w-[340px]">
        <img
          :src="profile.profileImage"
          :alt="profile.name"
          class="w-full h-auto object-contain max-h-[460px] drop-shadow-2xl"
        />
      </div>
    </div>
  </section>
</template>
