<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '../data/content.js'

const emit = defineEmits(['complete'])

const progress = ref(0)
const fading = ref(false)
let frameId = null
let startTime = null
const duration = 2800

function tick(timestamp) {
  if (!startTime) startTime = timestamp
  const elapsed = timestamp - startTime
  progress.value = Math.min((elapsed / duration) * 100, 100)

  if (elapsed < duration) {
    frameId = requestAnimationFrame(tick)
  } else {
    fading.value = true
    setTimeout(() => emit('complete'), 600)
  }
}

onMounted(() => {
  frameId = requestAnimationFrame(tick)
})

onUnmounted(() => {
  if (frameId) cancelAnimationFrame(frameId)
})
</script>

<template>
  <div
    :class="[
      'splash-screen fixed inset-0 z-[300] flex flex-col items-center justify-between',
      fading ? 'splash-fade-out' : '',
    ]"
  >
    <div class="flex-1 flex flex-col items-center justify-center w-full px-6">
      <img
        src="/assets/img/logo.png"
        alt="Logo"
        class="splash-logo w-24 md:w-28 h-auto mb-10"
      />
      <h1 class="splash-title text-white text-3xl md:text-4xl text-center">
        {{ profile.shortName }}
      </h1>
    </div>

    <div class="pb-16 md:pb-20 w-full flex justify-center px-8">
      <div class="splash-progress-track">
        <div
          class="splash-progress-fill"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>
  </div>
</template>
