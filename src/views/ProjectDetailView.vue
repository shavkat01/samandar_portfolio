<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowLeftIcon, DownloadIcon, ExternalLinkIcon } from 'lucide-vue-next'
import { useProjects } from '../data/projects'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
import { ref, onUnmounted } from 'vue'
import { XIcon, ChevronLeftIcon, ChevronRightIcon, LayoutDashboard, Grid3x3, LayoutGrid } from 'lucide-vue-next'

const selectedImageIndex = ref(null)
const layoutMode = ref('masonry') // 'masonry' | 'grid'
const gridCols = ref(3) // 3 | 6

const setLayout = (mode, cols = 3) => {
    layoutMode.value = mode
    if (mode === 'grid') gridCols.value = cols
}

const openImage = (index) => {
    selectedImageIndex.value = index
    document.body.style.overflow = 'hidden'
}

const closeImage = () => {
    selectedImageIndex.value = null
    document.body.style.overflow = 'auto'
}

const nextImage = (e) => {
    e?.stopPropagation()
    if (selectedImageIndex.value < project.value.screenshots.length - 1) {
        selectedImageIndex.value++
    } else {
        selectedImageIndex.value = 0 // Loop back
    }
}

const prevImage = (e) => {
    e?.stopPropagation()
    if (selectedImageIndex.value > 0) {
        selectedImageIndex.value--
    } else {
        selectedImageIndex.value = project.value.screenshots.length - 1 // Loop to end
    }
}

const handleKeydown = (e) => {
    if (selectedImageIndex.value === null) return
    if (e.key === 'Escape') closeImage()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
}

onMounted(() => {
    window.scrollTo(0, 0)
    window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'auto'
})

const projectId = route.params.id
const projects = useProjects(t)
const project = computed(() => projects.find(p => p.id === projectId))

const goBack = () => {
    router.back()
}

</script>

<template>
    <div v-if="project" class="min-h-screen bg-dark text-white pt-24 pb-20">
        <!-- Back Button -->
        <div class="container mx-auto px-6 mb-8">
            <button @click="goBack"
                class="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                <ArrowLeftIcon class="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                {{ t('projects.view_more') }}
                <!-- Reusing 'View More' key or similar for 'Back' if specific key not exists, or just hardcode 'Back' for now or add new key -->
                
            </button>
        </div>

        <div class="container mx-auto px-6">
            <div class="grid lg:grid-cols-2 gap-12">

                <!-- Left Column: Image & basic info -->
                <div v-motion-slide-visible-once-left>
                    <div
                        class="aspect-video relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] flex items-center justify-center p-10 border border-white/10 shadow-2xl">
                        <div class="absolute inset-0 bg-primary/20 blur-[60px] opacity-20"></div>
                        <img :src="project.image" :alt="project.title"
                            class="relative w-2/3 h-2/3 object-contain drop-shadow-2xl" />
                    </div>

                    <div class="mt-8 flex gap-4 flex-wrap">
                        <a v-for="link in project.links" :key="link.name" :href="link.url" target="_blank"
                            class="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 py-3 rounded-xl transition-all font-medium">
                            <component :is="link.icon" class="w-5 h-5" />
                            {{ link.name }}
                        </a>
                    </div>
                </div>

                <!-- Right Column: Details -->
                <div v-motion-slide-visible-once-right>
                    <h1
                        class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                        {{ project.title }}
                    </h1>
                    <span
                        class="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
                        {{ project.category }}
                    </span>

                    <div class="prose prose-invert max-w-none text-gray-300 leading-relaxed text-lg mb-8">
                        {{ project.description }}
                    </div>

                    <h3 class="text-xl font-bold mb-4">Technologies</h3>
                    <div class="flex flex-wrap gap-2 mb-8">
                        <span v-for="tech in project.tech" :key="tech"
                            class="px-4 py-2 rounded-lg bg-white/5 text-gray-300 border border-white/5 hover:border-secondary/50 transition-colors">
                            {{ tech }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Screenshots Gallery -->
            <div v-if="project.screenshots && project.screenshots.length > 0" class="mt-20">
                <div class="flex flex-wrap items-center justify-between mb-8 gap-4">
                    <h2 class="text-3xl font-bold flex items-center gap-3">
                        <span class="w-8 h-1 bg-secondary rounded-full"></span>
                        Gallery
                    </h2>

                    <!-- Layout Controls -->
                    <div class="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
                        <button @click="setLayout('masonry')"
                            :class="['p-2 rounded-md transition-all', layoutMode === 'masonry' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5']"
                            title="Masonry View">
                            <LayoutDashboard class="w-5 h-5" />
                        </button>
                        <div class="w-px h-4 bg-white/10 mx-1"></div>
                        <button @click="setLayout('grid', 3)"
                            :class="['p-2 rounded-md transition-all', layoutMode === 'grid' && gridCols === 3 ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5']"
                            title="Grid View (3 cols)">
                            <Grid3x3 class="w-5 h-5" />
                        </button>
                        <button @click="setLayout('grid', 6)"
                            :class="['p-2 rounded-md transition-all', layoutMode === 'grid' && gridCols === 6 ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5']"
                            title="Grid View (6 cols)">
                            <LayoutGrid class="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div :class="[
                    'grid gap-4 transition-all duration-500 items-start',
                    layoutMode === 'masonry' ? 'grid-cols-1 md:grid-cols-3 auto-rows-[200px]' : '',
                    layoutMode === 'grid' && gridCols === 3 ? 'grid-cols-1 md:grid-cols-3' : '',
                    layoutMode === 'grid' && gridCols === 6 ? 'grid-cols-2 md:grid-cols-6' : ''
                ]">
                    <div v-for="(shot, index) in project.screenshots" :key="index" @click="openImage(index)" :class="[
                        'rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all shadow-lg group cursor-pointer relative',
                        layoutMode === 'masonry' && index === 0 ? 'md:col-span-2 md:row-span-2' : '',
                        layoutMode === 'masonry' ? 'h-full' : ''
                    ]" v-motion-slide-visible-once-bottom :delay="index * 50">

                        <div
                            class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10 flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span class="bg-black/50 p-2 rounded-full backdrop-blur-sm">
                                <ExternalLinkIcon class="w-6 h-6 text-white" />
                            </span>
                        </div>

                        <img :src="shot" :class="[
                            'w-full transform group-hover:scale-105 transition-transform duration-700',
                            layoutMode === 'masonry' ? 'h-full object-cover' : 'h-auto object-contain'
                        ]" loading="lazy" />
                    </div>
                </div>
            </div>
        </div>

        <!-- Lightbox Modal -->
        <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0"
            enter-to-class="opacity-100" leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100" leave-to-class="opacity-0">
            <div v-if="selectedImageIndex !== null"
                class="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
                @click="closeImage">

                <!-- Close Button -->
                <button @click="closeImage"
                    class="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50">
                    <XIcon class="w-8 h-8" />
                </button>

                <!-- Navigation Buttons -->
                <button @click.stop="prevImage"
                    class="absolute left-4 md:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 group">
                    <ChevronLeftIcon class="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button @click.stop="nextImage"
                    class="absolute right-4 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 group">
                    <ChevronRightIcon class="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                </button>

                <!-- Main Image -->
                <div class="relative max-w-7xl max-h-[90vh] w-full flex items-center justify-center" @click.stop>
                    <img :src="project.screenshots[selectedImageIndex]"
                        class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        :alt="project.title + ' screenshot'" />

                    <!-- Counter -->
                    <div class="absolute bottom-[-3rem] left-1/2 -translate-x-1/2 text-gray-400 font-medium">
                        {{ selectedImageIndex + 1 }} / {{ project.screenshots.length }}
                    </div>
                </div>
            </div>
        </transition>
    </div>
    <div v-else class="min-h-screen flex items-center justify-center text-white">
        Project not found
    </div>
</template>
