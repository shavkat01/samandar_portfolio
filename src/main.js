import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { MotionPlugin } from '@vueuse/motion'
import './style.css'
import App from './App.vue'
import router from './router'

import en from './locales/en.json'
import ru from './locales/ru.json'
import uz from './locales/uz.json'

const i18n = createI18n({
    legacy: false,
    locale: 'uz', // default locale
    fallbackLocale: 'en',
    messages: {
        en,
        ru,
        uz
    }
})

const app = createApp(App)

app.use(router)
app.use(i18n)
app.use(MotionPlugin)

app.mount('#app')
