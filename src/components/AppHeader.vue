<script setup>
import { navLinks } from '../data/content.js'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  activeSection: String,
})

const emit = defineEmits(['navigate'])

const mobileOpen = defineModel('mobileOpen', { type: Boolean, default: false })

function navigate(id) {
  emit('navigate', id)
  mobileOpen.value = false
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-black dark:bg-gray-950 shadow-md transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
      <a href="#hero" class="text-white font-bold text-lg tracking-wide shrink-0" @click.prevent="navigate('hero')">
        Mon Portfolio
      </a>

      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :class="['nav-link', { active: activeSection === link.id }]"
          @click.prevent="navigate(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <ThemeToggle />

        <button
          class="md:hidden text-white p-2"
          aria-label="Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-all duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition-all duration-150"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav v-if="mobileOpen" class="md:hidden bg-black dark:bg-gray-950 border-t border-gray-800 px-6 py-4 flex flex-col gap-3">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :class="['nav-link py-2', { active: activeSection === link.id }]"
          @click.prevent="navigate(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>
    </Transition>
  </header>
</template>
