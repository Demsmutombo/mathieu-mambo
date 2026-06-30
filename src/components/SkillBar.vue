<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  name: String,
  level: { type: Number, default: 100 },
  delay: { type: Number, default: 0 },
})

const barRef = ref(null)
const animated = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => { animated.value = true }, props.delay)
        observer.disconnect()
      }
    },
    { threshold: 0.2 }
  )
  if (barRef.value) observer.observe(barRef.value)
})
</script>

<template>
  <div ref="barRef" class="mb-5">
    <div class="flex justify-between items-start gap-3 mb-1.5">
      <span class="text-xs font-semibold text-theme-label uppercase tracking-wide leading-snug">{{ name }}</span>
      <span class="text-xs font-semibold text-theme-muted shrink-0">{{ level }}%</span>
    </div>
    <div class="skill-bar-track">
      <div
        class="skill-bar-fill"
        :style="{ width: animated ? `${level}%` : '0%' }"
      />
    </div>
  </div>
</template>
