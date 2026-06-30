<script setup>
import {
  profile,
  personalInfo,
  sidebarLanguages,
  sidebarSkills,
  socialLinks,
} from '../data/content.js'
import CircularProgress from './CircularProgress.vue'
</script>

<template>
  <div class="p-6">
    <div class="text-center mb-6 pb-6 border-b border-canvas-border">
      <img
        :src="profile.profileImage"
        :alt="profile.name"
        class="w-24 h-24 rounded-full object-cover mx-auto mb-3 border-2 border-canvas-border"
      />
      <h2 class="text-white font-bold">{{ profile.shortName }}</h2>
      <p class="text-muted text-xs mt-1">{{ profile.title }}</p>
    </div>

    <div class="space-y-2 mb-6 pb-6 border-b border-canvas-border">
      <div v-for="item in personalInfo" :key="item.label" class="flex justify-between text-xs">
        <span class="text-white font-semibold">{{ item.label }}</span>
        <span class="text-muted">{{ item.value }}</span>
      </div>
    </div>

    <div class="mb-6 pb-6 border-b border-canvas-border">
      <p class="text-white text-xs font-bold mb-3">Langues</p>
      <div class="flex justify-between">
        <div v-for="lang in sidebarLanguages" :key="lang.name" class="flex flex-col items-center gap-1">
          <CircularProgress :level="lang.level" :size="56" :stroke="3" />
          <span class="text-muted text-[10px]">{{ lang.name }}</span>
        </div>
      </div>
    </div>

    <div class="mb-6">
      <p class="text-white text-xs font-bold mb-3">Compétences</p>
      <div class="space-y-3">
        <div v-for="skill in sidebarSkills.slice(0, 4)" :key="skill.name">
          <div class="flex justify-between text-[10px] mb-1">
            <span class="text-muted">{{ skill.name }}</span>
            <span class="text-muted">{{ skill.level }}%</span>
          </div>
          <div class="h-1 bg-canvas-border rounded-full">
            <div class="h-full bg-accent rounded-full" :style="{ width: `${skill.level}%` }" />
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-center gap-4">
      <a
        v-for="link in socialLinks"
        :key="link.name"
        :href="link.href"
        class="text-muted hover:text-accent"
      >
        <svg v-if="link.icon === 'email'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>
    </div>
  </div>
</template>
