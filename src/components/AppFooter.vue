<script setup>
import { profile } from '../data/content.js'
</script>

<template>
  <footer class="bg-black dark:bg-gray-950 text-white py-10 transition-colors duration-300 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p class="text-sm text-gray-400">
          © {{ new Date().getFullYear() }}
          <strong class="text-white font-semibold">{{ profile.shortName }}</strong>
          — Tous droits réservés
        </p>

        <p class="text-sm text-gray-500">
          Site réalisé par
          <a
            href="https://www.onememoria.com"
            target="_blank"
            rel="noopener noreferrer"
            class="text-primary font-semibold hover:text-blue-300 transition-colors ml-1"
          >
            One Memoria
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
