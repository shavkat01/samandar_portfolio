<script setup>
import { useI18n } from 'vue-i18n'
import { Phone as PhoneIcon, Mail as MailIcon, Send as SendIcon } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
  <section id="contact" class="py-20 bg-gradient-to-t from-black/50 to-transparent">
    <div class="container mx-auto px-6">
      <div
        class="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-8">{{ t('contact.title') }}</h2>

        <div class="grid md:grid-cols-3 gap-8">
          <a href="tel:+998996809906" class="flex flex-col items-center group">
            <div
              class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
              <PhoneIcon class="w-6 h-6 text-white" />
            </div>
            <p class="text-gray-300 group-hover:text-white transition-colors">+998 99 680 99 06</p>
            <span class="text-sm text-gray-500">{{ t('contact.phone') }}</span>
          </a>

          <a href="mailto:samandarflutter@gmail.com" class="flex flex-col items-center group">
            <div
              class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
              <MailIcon class="w-6 h-6 text-white" />
            </div>
            <p class="text-gray-300 group-hover:text-white transition-colors">samandarflutter@gmail.com</p>
            <span class="text-sm text-gray-500">{{ t('contact.email') }}</span>
          </a>

          <a href="https://t.me/just_programmerr" target="_blank" class="flex flex-col items-center group">
            <div
              class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
              <SendIcon class="w-6 h-6 text-white" />
            </div>
            <p class="text-gray-300 group-hover:text-white transition-colors">@just_programmerr</p>
            <span class="text-sm text-gray-500">{{ t('contact.telegram') }}</span>
          </a>
        </div>
      </div>

      <footer class="mt-20 text-center text-gray-600">
        <p>&copy; 2026 Samandar Egamnazarov. Built with Vue 3 & Tailwind.</p>
      </footer>
    </div>
  </section>
</template>
