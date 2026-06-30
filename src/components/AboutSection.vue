<script setup>
import { about, aboutInfoFields, skills, languageSkills, profile } from '../data/content.js'
import SkillBar from './SkillBar.vue'
</script>

<template>
  <section id="about" class="section-white border-t border-gray-100 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12">
        <!-- Colonne gauche : infos + compétences -->
        <div class="lg:col-span-5">
          <img
            :src="profile.aboutImage"
            alt="Photo de Mathieu Mambo"
            class="w-full max-w-sm mx-auto lg:mx-0 rounded-sm shadow-md dark:shadow-black/40 mb-8 object-cover object-[50%_20%] aspect-[3/4]"
          />

          <div class="space-y-2.5 mb-10 text-sm">
            <p v-for="field in aboutInfoFields" :key="field.label">
              <strong class="text-theme-strong">{{ field.label }} :</strong>
              <a
                v-if="field.href"
                :href="field.href"
                class="text-primary hover:underline ml-1"
              >{{ field.value }}</a>
              <span v-else class="text-theme-body ml-1">{{ field.value }}</span>
            </p>
          </div>

          <div id="skills" class="scroll-mt-24">
            <h3 class="skills-block-title">Compétences</h3>
            <SkillBar
              v-for="(skill, i) in skills"
              :key="skill.name"
              :name="skill.name"
              :level="skill.level"
              :delay="i * 50"
            />

            <h3 class="skills-block-title mt-8">Langues</h3>
            <SkillBar
              v-for="(lang, i) in languageSkills"
              :key="lang.name"
              :name="lang.name"
              :level="lang.level"
              :delay="(skills.length + i) * 50"
            />
          </div>
        </div>

        <!-- Colonne droite : bio -->
        <div class="lg:col-span-7">
          <h2 class="text-2xl md:text-3xl font-bold text-theme-heading mb-6 section-title-accent">
            <span>À</span> propos de moi
          </h2>

          <div class="space-y-4 text-theme-body text-sm leading-relaxed mb-10">
            <p v-for="(para, i) in about.paragraphs" :key="i">{{ para }}</p>
          </div>

          <h3 class="text-lg font-bold text-theme-heading mb-3">Centres d'intérêt</h3>
          <ul class="text-theme-body text-sm mb-8 space-y-1">
            <li v-for="item in about.interests" :key="item">- {{ item }}</li>
          </ul>

          <h3 class="text-lg font-bold text-theme-heading mb-3">Qualités</h3>
          <ul class="text-theme-body text-sm space-y-1">
            <li v-for="item in about.qualities" :key="item">- {{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
