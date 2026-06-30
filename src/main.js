import { createApp } from 'vue'
import { initTheme } from './composables/useTheme.js'
import './style.css'
import App from './App.vue'

initTheme()
createApp(App).mount('#app')
