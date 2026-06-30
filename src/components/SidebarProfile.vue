<script setup>
import { ref, onMounted } from 'vue'
import {
  profile,
  personalInfo,
  sidebarLanguages,
  sidebarSkills,
  socialLinks,
} from '../data/content.js'
import CircularProgress from './CircularProgress.vue'

const animated = ref(false)

onMounted(() => {
  setTimeout(() => { animated.value = true }, 300)
})
</script>

<template>
  <aside class="hidden xl:flex flex-col w-sidebar min-h-screen bg-canvas-deeper border-r border-canvas-border shrink-0 overflow-y-auto">
    <div class="p-8 pb-6 text-center border-b border-canvas-border">
      <div class="relative inline-block mb-4">
        <img
          :src="profile.profileImage"
          :alt="profile.name"
          class="w-28 h-28 rounded-full object-cover border-2 border-canvas-border"
        />
        <span class="absolute bottom-1 right-1 w-4 h-4 bg-accent rounded-full border-2 border-canvas-deeper" />
      </div>
      <h1 class="text-lg font-bold text-white leading-tight">{{ profile.shortName }}</h1>
      <p class="text-muted text-xs mt-1 leading-relaxed">{{ profile.title }}</p>
    </div>

    <div class="p-6 border-b border-canvas-border space-y-3">
      <div
        v-for="item in personalInfo"
        :key="item.label"
        class="flex justify-between items-start gap-2"
      >
        <span class="info-label shrink-0">{{ item.label }} :</span>
        <a
          v-if="item.href"
          :href="item.href"
          class="info-value text-right hover:text-accent transition-colors truncate"
        >{{ item.value }}</a>
        <span v-else class="info-value text-right">{{ item.value }}</span>
      </div>
    </div>

    <div class="p-6 border-b border-canvas-border">
      <h3 class="text-sm font-bold text-white mb-5">Langues</h3>
      <div class="flex justify-between gap-2">
        <div
          v-for="lang in sidebarLanguages"
          :key="lang.name"
          class="flex flex-col items-center gap-2"
        >
          <CircularProgress :level="animated ? lang.level : 0" :size="72" />
          <span class="text-muted text-[11px] text-center leading-tight">{{ lang.name }}</span>
        </div>
      </div>
    </div>

    <div class="p-6 border-b border-canvas-border flex-1">
      <h3 class="text-sm font-bold text-white mb-4">Compétences</h3>
      <div class="space-y-4">
        <div v-for="skill in sidebarSkills" :key="skill.name">
          <div class="flex justify-between items-center mb-1.5">
            <span class="text-muted text-xs capitalize">{{ skill.name }}</span>
            <span class="text-muted text-xs">{{ skill.level }}%</span>
          </div>
          <div class="h-1 bg-canvas-border rounded-full overflow-hidden">
            <div
              class="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
              :style="{ width: animated ? `${skill.level}%` : '0%' }"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="p-6 flex justify-center gap-4">
      <a
        v-for="link in socialLinks"
        :key="link.name"
        :href="link.href"
        :title="link.name"
        class="text-muted hover:text-accent transition-colors"
      >
        <svg v-if="link.icon === 'email'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>
    </div>
  </aside>
</template>
