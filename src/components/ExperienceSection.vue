<script setup>
import { useI18n } from 'vue-i18n'
import { BriefcaseIcon, GraduationCapIcon, CalendarIcon } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
    <section id="experience" class="py-20 relative">
        <div class="container mx-auto px-6">
            <div class="grid md:grid-cols-2 gap-12">

                <!-- Experience Column -->
                <div v-motion-slide-visible-once-left>
                    <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                        <span class="p-2 bg-primary/20 rounded-lg text-primary">
                            <BriefcaseIcon class="w-6 h-6" />
                        </span>
                        {{ t('experience.title') }}
                    </h2>

                    <div class="space-y-8 relative border-l-2 border-white/10 ml-3 pl-8">
                        <!-- Experience Item -->
                        <div class="relative">
                            <span
                                class="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-dark"></span>
                            <h3 class="text-xl font-bold text-white">Perfona IT Company</h3>
                            <p class="text-primary font-medium">Flutter Developer</p>
                            <div class="flex items-center gap-2 text-sm text-gray-500 mt-1 mb-3">
                                <CalendarIcon class="w-4 h-4" />
                                <span>2025 Oct - {{ t('experience.current') }}</span>
                            </div>
                            <p class="text-gray-400 text-sm">
                                {{ t('experience.description_perfona') }}
                            </p>
                        </div>

                        <!-- Freelance / Previous (Optional, generic if needed) -->
                        <div class="relative">
                            <span
                                class="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-gray-600 border-4 border-dark"></span>
                            <h3 class="text-xl font-bold text-white">Freelance</h3>
                            <p class="text-gray-400 font-medium">Mobile App Developer</p>
                            <div class="flex items-center gap-2 text-sm text-gray-500 mt-1 mb-3">
                                <CalendarIcon class="w-4 h-4" />
                                <span>2024 - 2025</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Education Column -->
                <div v-motion-slide-visible-once-right>
                    <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                        <span class="p-2 bg-secondary/20 rounded-lg text-secondary">
                            <GraduationCapIcon class="w-6 h-6" />
                        </span>
                        {{ t('education.title') }}
                    </h2>

                    <div class="space-y-8 relative border-l-2 border-white/10 ml-3 pl-8">
                        <!-- Education Item 1 -->
                        <div class="relative">
                            <span
                                class="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-secondary border-4 border-dark"></span>
                            <h3 class="text-xl font-bold text-white">Najot Ta'lim</h3>
                            <p class="text-secondary font-medium">Flutter Bootcamp</p>
                            <div class="flex items-center gap-2 text-sm text-gray-500 mt-1 mb-3">
                                <CalendarIcon class="w-4 h-4" />
                                <span>2025 - 2025</span>
                            </div>
                            <p class="text-gray-400 text-sm">
                                Flutter & Dart bo'yicha chuqurlashtirilgan o'quv kursi.
                            </p>
                        </div>

                        <!-- Education Item 2 -->
                        <div class="relative">
                            <span
                                class="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-gray-600 border-4 border-dark"></span>
                            <h3 class="text-xl font-bold text-white">PDP Academy</h3>
                            <p class="text-gray-400 font-medium">Foundation</p>
                            <div class="flex items-center gap-2 text-sm text-gray-500 mt-1 mb-3">
                                <CalendarIcon class="w-4 h-4" />
                                <span>2024 - 2025</span>
                            </div>
                            <p class="text-gray-400 text-sm">
                                C++ dasturlash asoslari.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>
