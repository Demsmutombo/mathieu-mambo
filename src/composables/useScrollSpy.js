import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollSpy(sectionIds, scrollContainerRef = null) {
  const activeSection = ref(sectionIds[0])

  function getContainer() {
    return scrollContainerRef?.value ?? null
  }

  function updateActiveSection() {
    const container = getContainer()
    const scrollTop = container ? container.scrollTop : window.scrollY
    const threshold = scrollTop + 120

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i])
      if (!el) continue

      const top = container
        ? el.offsetTop
        : el.getBoundingClientRect().top + window.scrollY

      if (top <= threshold) {
        activeSection.value = sectionIds[i]
        break
      }
    }
  }

  onMounted(() => {
    const container = getContainer()
    const target = container || window
    target.addEventListener('scroll', updateActiveSection, { passive: true })
    updateActiveSection()
  })

  onUnmounted(() => {
    const container = getContainer()
    const target = container || window
    target.removeEventListener('scroll', updateActiveSection)
  })

  function scrollTo(id) {
    const el = document.getElementById(id)
    const container = getContainer()
    if (!el) return

    if (container) {
      container.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return { activeSection, scrollTo }
}
