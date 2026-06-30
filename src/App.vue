<script setup>
import { ref } from 'vue'
import { navLinks } from './data/content.js'
import { useScrollSpy } from './composables/useScrollSpy.js'
import SplashScreen from './components/SplashScreen.vue'
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ResumeSection from './components/ResumeSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import VideoSection from './components/VideoSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import ScrollToTop from './components/ScrollToTop.vue'
import FloatingWhatsApp from './components/FloatingWhatsApp.vue'

const sectionIds = navLinks.map(l => l.id)
const { activeSection, scrollTo } = useScrollSpy(sectionIds)

const mobileOpen = ref(false)
const loading = ref(true)

function handleNavigate(id) {
  scrollTo(id)
  mobileOpen.value = false
}

function onSplashComplete() {
  loading.value = false
}
</script>

<template>
  <SplashScreen v-if="loading" @complete="onSplashComplete" />

  <div :class="['min-h-screen transition-all duration-300', loading ? 'opacity-0' : 'opacity-100']">
    <AppHeader
      v-model:mobile-open="mobileOpen"
      :active-section="activeSection"
      @navigate="handleNavigate"
    />

    <main>
      <HeroSection />
      <AboutSection />
      <ResumeSection />
      <PortfolioSection />
      <VideoSection />
      <ContactSection />
    </main>

    <AppFooter />
    <FloatingWhatsApp />
    <ScrollToTop />
  </div>
</template>
