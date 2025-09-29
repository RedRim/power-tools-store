import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { create } from 'naive-ui'

const app = createApp(App)

app.use(create)

app.mount('#app')
