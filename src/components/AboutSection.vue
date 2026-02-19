<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="py-20 relative overflow-hidden">
    <div class="container mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center gap-12">
        <!-- Image/Visual Column -->
        <div class="w-full md:w-1/2 flex justify-center" v-motion-slide-visible-once-left>
          <div
            class="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
            <div
              class="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:opacity-100 opacity-0 transition-opacity duration-500">
            </div>
            <!-- Placeholder for About Image -->
            <img src="/images/samandar.png" alt="About Samandar"
              class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        <!-- Content Column -->
        <div class="w-full md:w-1/2" v-motion-slide-visible-once-right>
          <h2 class="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
            <span class="w-12 h-1 bg-primary rounded-full"></span>
            {{ t('about.title') }}
          </h2>

          <p class="text-gray-300 text-lg leading-relaxed mb-6">
            {{ t('about.description') }}
          </p>

          <div class="grid grid-cols-2 gap-6">
            <div class="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-primary/50 transition-all">
              <h3 class="text-2xl font-bold text-primary mb-1">2+</h3>
              <p class="text-sm text-gray-400">Years Experience</p>
            </div>
            <div class="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-secondary/50 transition-all">
              <h3 class="text-2xl font-bold text-secondary mb-1">5+</h3>
              <p class="text-sm text-gray-400">Projects Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
