import { ref } from 'vue'

const STORAGE_KEY = 'portfolio-theme'
const isDark = ref(false)
let initialized = false

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
}

export function initTheme() {
  if (initialized) return
  initialized = true

  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved === 'dark')
    return
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  applyTheme(prefersDark)
}

export function useTheme() {
  function toggleTheme() {
    applyTheme(!isDark.value)
  }

  function setLight() {
    applyTheme(false)
  }

  function setDark() {
    applyTheme(true)
  }

  return { isDark, toggleTheme, setLight, setDark }
}
