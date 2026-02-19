<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ExternalLink as ExternalLinkIcon, Smartphone as SmartphoneIcon } from 'lucide-vue-next'
import { useProjects } from '../data/projects'

const { t } = useI18n()
const router = useRouter()

const projects = computed(() => useProjects(t))

const goToProject = (id) => {
  router.push({ name: 'project-detail', params: { id } })
}
</script>

<template>
  <section id="portfolio" class="py-20 relative">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
        <span class="w-12 h-1 bg-secondary rounded-full"></span>
        {{ t('projects.title') }}
      </h2>

      <div class="grid md:grid-cols-2 gap-8">
        <div v-for="(project, index) in projects" :key="project.title" @click="goToProject(project.id)"
          class="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500 cursor-pointer"
          v-motion-slide-visible-once-bottom :delay="index * 100">
          <!-- Image / Logo Area -->
          <div
            class="aspect-video relative overflow-hidden bg-gradient-to-br from-[#1e293b] to-[#0f172a] flex items-center justify-center p-10 group-hover:from-[#1e293b] group-hover:to-[#1e293b] transition-all duration-500">
            <!-- Glow Effect -->
            <div
              class="absolute inset-0 bg-primary/20 blur-[60px] opacity-0 group-hover:opacity-40 transition-opacity duration-700">
            </div>

            <img :src="project.image" :alt="project.title"
              class="relative rounded-full object-contain filter drop-shadow-xl transform group-hover:scale-105 transition-transform duration-500" />
          </div>

          <!-- Content -->
          <div class="p-6">
            <div class="flex justify-between items-start mb-4">
              <div>
                <span class="text-primary text-xs font-bold tracking-wider uppercase mb-2 block">{{ project.category
                }}</span>
                <h3
                  class="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                  {{ project.title }}
                </h3>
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
