<script setup>
import { education, certificates, experience, resumeIntro } from '../data/content.js'
</script>

<template>
  <section id="resume" class="section-white border-t border-gray-100 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-6">
      <h2 class="section-title">Résumé</h2>
      <div class="section-title-line" />
      <p class="text-center text-theme-body text-sm max-w-4xl mx-auto mb-14 leading-relaxed">
        {{ resumeIntro }} Actuellement Consultant Comptable chez CEP-O (Projet PASEA), je suis spécialisé dans la gestion financière de projets financés par la Banque Mondiale, le Fonds Mondial-GAVi, l'Union Européenne et l'État.
      </p>

      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <h3 class="text-xl font-bold text-theme-heading mb-8">Formation</h3>
          <div class="relative pl-6 border-l-2 border-primary space-y-8">
            <div v-for="(item, i) in education" :key="i" class="timeline-item relative pl-4">
              <h4 class="font-bold text-theme-heading text-sm uppercase tracking-wide mb-1">{{ item.title }}</h4>
              <p class="text-primary text-sm italic mb-1">{{ item.school }}</p>
              <p v-if="item.period" class="text-theme-muted text-sm">{{ item.period }}</p>
              <p v-if="item.detail" class="text-theme-body text-sm mt-1">{{ item.detail }}</p>
            </div>

            <div v-for="(cert, i) in certificates.slice(0, 3)" :key="'c'+i" class="timeline-item relative pl-4">
              <h4 class="font-bold text-theme-heading text-sm uppercase tracking-wide mb-1">{{ cert.title }}</h4>
              <p class="text-primary text-sm italic">{{ cert.issuer }}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-xl font-bold text-theme-heading mb-8">Expérience Professionnelle</h3>
          <div class="relative pl-6 border-l-2 border-primary space-y-8">
            <div v-for="(job, i) in experience" :key="i" class="timeline-item relative pl-4">
              <h4 class="font-bold text-theme-heading text-sm uppercase tracking-wide mb-1">{{ job.title }}</h4>
              <p class="text-theme-heading text-sm font-semibold mb-1">{{ job.period }}</p>
              <p class="text-primary text-sm italic mb-3">{{ job.company }}</p>
              <ul class="space-y-1">
                <li v-for="(task, j) in job.tasks" :key="j" class="text-theme-body text-sm flex gap-2">
                  <span class="text-primary shrink-0">•</span>
                  {{ task }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
