<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const skills = [
  { name: 'Flutter', category: 'Mobile' },
  { name: 'Dart', category: 'Language' },
  { name: 'Bloc & Cubit', category: 'State Management' },
  { name: 'Provider', category: 'State Management' },
  { name: 'Riverpod', category: 'State Management' },
  { name: 'GetX', category: 'State Management' },
  { name: 'Clean Architecture', category: 'Architecture' },
  { name: 'MVVM', category: 'Architecture' },
  { name: 'Get_It', category: 'DI' },
  { name: 'Hive', category: 'Database' },
  { name: 'ObjectBox', category: 'Database' },
  { name: 'SqlFlite', category: 'Database' },
  { name: 'SharedPreferences', category: 'Storage' },
  { name: 'Google Map', category: 'Service' },
  { name: 'Yandex MapKit', category: 'Service' },
  { name: 'GoRouter', category: 'Navigation' },
  { name: 'Http & Dio', category: 'Networking' },
  { name: 'Firebase', category: 'Backend' },
  { name: 'REST API', category: 'Networking' },
  { name: 'Animations', category: 'UI' },
]
</script>

<template>
  <section id="skills" class="py-20 bg-black/20">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl md:text-4xl font-bold mb-12 text-center" v-motion-slide-visible-once-bottom>
        {{ t('skills.title') }}
      </h2>

      <div class="flex flex-wrap justify-center gap-4">
        <div 
          v-for="(skill, index) in skills" 
          :key="skill.name"
          class="group relative px-6 py-3 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all cursor-default overflow-hidden"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visibleOnce="{ opacity: 1, y: 0, transition: { delay: index * 50 } }"
        >
          <div class="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span class="relative z-10 text-gray-300 group-hover:text-white font-medium">{{ skill.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
