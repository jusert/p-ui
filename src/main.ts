import { createApp } from 'vue'
import App from './App.vue'
import './theme/tokens.css'
import './theme/fonts.css'
import './theme/primitives.css'
import './theme/shell.css'
import './playground.css'

if (import.meta.env.DEV) import('./theme/fonts.local.css')
createApp(App).mount('#app')
