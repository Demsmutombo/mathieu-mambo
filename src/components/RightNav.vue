<script setup>
import { navLinks } from '../data/content.js'

defineProps({
  activeSection: String,
})

const emit = defineEmits(['navigate', 'toggle-menu'])
const mobileOpen = defineModel('mobileOpen', { type: Boolean, default: false })

function navigate(id) {
  emit('navigate', id)
  mobileOpen.value = false
}
</script>

<template>
  <aside class="fixed right-0 top-0 z-50 flex flex-col items-center w-rightnav h-screen bg-canvas-deeper border-l border-canvas-border">
    <button
      class="mt-6 p-2 text-muted hover:text-accent transition-colors"
      aria-label="Menu"
      @click="$emit('toggle-menu')"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <nav class="flex-1 flex flex-col items-center justify-center gap-8 py-8">
      <a
        v-for="link in navLinks"
        :key="link.id"
        :href="`#${link.id}`"
        :class="[
          'writing-vertical text-[10px] font-semibold tracking-[0.2em] transition-colors duration-300',
          activeSection === link.id ? 'text-accent' : 'text-muted hover:text-white',
        ]"
        style="writing-mode: vertical-rl; text-orientation: mixed;"
        @click.prevent="navigate(link.id)"
      >
        {{ link.label }}
      </a>
    </nav>
  </aside>

  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        class="xl:hidden fixed inset-0 z-[60] bg-black/70"
        @click="mobileOpen = false"
      />
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-300"
      enter-from-class="-translate-x-full"
      leave-active-class="transition-transform duration-200"
      leave-to-class="-translate-x-full"
    >
      <div
        v-if="mobileOpen"
        class="xl:hidden fixed left-0 top-0 z-[70] w-[300px] h-full bg-canvas-deeper border-r border-canvas-border overflow-y-auto"
      >
        <slot name="mobile-sidebar" />
      </div>
    </Transition>
  </Teleport>
</template>
