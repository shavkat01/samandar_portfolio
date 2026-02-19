<script setup>
import { useI18n } from 'vue-i18n'
import { ExternalLink as ExternalLinkIcon, Smartphone as SmartphoneIcon } from 'lucide-vue-next'

const { t } = useI18n()

const projects = [
  {
    title: 'Sayqal school',
    category: 'Education',
    description: 'O\'quvchilar va ustozlar uchun online test ishlash ilovasi. 500+ foydalanuvchi.',
    tech: ['Bloc', 'Clean Architecture', 'GetIt', 'Hive'],
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Sayqal+School', // Will replace later
    links: [
      { name: 'Play Store', url: 'https://play.google.com/store/apps/details?id=uz.sayqal_school', icon: SmartphoneIcon },
      { name: 'App Store', url: 'https://apps.apple.com/us/app/sayqal-school/id6756007645', icon: SmartphoneIcon }
    ]
  },
  {
    title: 'Online Market app',
    category: 'E-commerce',
    description: 'Uy jihozlari savdosiga mo\'ljallangan onlayn do\'kon. Firebase, Bloc va Clean Architecture.',
    tech: ['Bloc', 'Firebase', 'Clean Arch', 'GoRouter'],
    image: 'https://placehold.co/600x400/1e293b/ffffff?text=Online+Market', // Will replace later
    links: [
      { name: 'Details', url: '#', icon: ExternalLinkIcon }
    ]
  }
]
</script>

<template>
  <section id="portfolio" class="py-20 relative">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
        <span class="w-12 h-1 bg-secondary rounded-full"></span>
        {{ t('projects.title') }}
      </h2>

      <div class="grid md:grid-cols-2 gap-8">
        <div v-for="(project, index) in projects" :key="project.title"
          class="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500"
          v-motion-slide-visible-once-bottom :delay="index * 100">
          <!-- Image -->
          <div class="aspect-video overflow-hidden">
            <img :src="project.image" :alt="project.title"
              class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          </div>

          <!-- Content -->
          <div class="p-6">
            <div class="flex justify-between items-start mb-4">
              <div>
                <span class="text-primary text-sm font-medium">{{ project.category }}</span>
                <h3 class="text-xl font-bold text-white mt-1 group-hover:text-primary transition-colors">{{
                  project.title }}</h3>
              </div>
            </div>

            <p class="text-gray-400 text-sm mb-6">{{ project.description }}</p>

            <!-- Tech Stack -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span v-for="tech in project.tech" :key="tech"
                class="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/5">
                {{ tech }}
              </span>
            </div>

            <!-- Links -->
            <div class="flex gap-4">
              <a v-for="link in project.links" :key="link.name" :href="link.url" target="_blank"
                class="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                <component :is="link.icon" class="w-4 h-4" />
                {{ link.name }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
