<script setup>
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'

const { t } = useI18n()

// Typing effect logic could go here, or just use CSS animations
</script>

<template>
  <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
    <!-- Background Elements -->
    <div class="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
      <div
        class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse">
      </div>
      <div
        class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000">
      </div>
    </div>

    <div class="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <!-- Text Content -->
      <div class="text-left space-y-6" v-motion-slide-visible-once-left>
        <h2 class="text-xl md:text-2xl text-primary font-medium tracking-wide">
          {{ t('hero.greeting') }}
        </h2>

        <h1 class="text-5xl md:text-7xl font-bold leading-tight text-white">
          Samandar <br />
          <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Egamnazarov
          </span>
        </h1>

        <p class="text-2xl md:text-3xl text-gray-400 font-light">
          {{ t('hero.role') }}
        </p>

        <p class="text-gray-400 max-w-lg leading-relaxed text-lg">
          {{ t('hero.description') }}
        </p>

        <div class="pt-4 flex gap-4">
          <a href="#contact"
            class="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold shadow-lg hover:shadow-primary/50 transition-all transform hover:-translate-y-1">
            {{ t('hero.cta') }}
          </a>
          <a href="#portfolio"
            class="px-8 py-3 border border-white/20 rounded-full text-white font-semibold hover:bg-white/10 transition-all">
            {{ t('header.portfolio') }}
          </a>
        </div>
      </div>

      <!-- Visual Content (Abstract or Image) -->
      <div class="relative flex justify-center" v-motion-fade-visible-once>
        <!-- Placeholder for Avatar or 3D Element -->
        <div class="relative w-80 h-80 md:w-96 md:h-96">
          <div
            class="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-2xl opacity-50 animate-blob">
          </div>
          <!-- While we wait for a real image, we use a stylish placeholder or code snippet look -->
            <div class="relative bg-dark/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500">
                <div class="flex space-x-2 mb-4">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div class="space-y-2 font-mono text-sm text-gray-300">
                    <p><span class="text-purple-400">class</span> <span class="text-yellow-300">Developer</span> {</p>
                    <p class="pl-4"><span class="text-blue-400">String</span> name = <span class="text-green-300">'Samandar'</span>;</p>
                    <p class="pl-4"><span class="text-blue-400">List&lt;String&gt;</span> skills = [</p>
                    <p class="pl-8"><span class="text-green-300">'Flutter'</span>,</p>
                    <p class="pl-8"><span class="text-green-300">'Dart'</span>,</p>
                    <p class="pl-8"><span class="text-green-300">'Clean Arch'</span>,</p>
                    <p class="pl-4">];</p>
                    <p>}</p>
                </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }

  33% {
    transform: translate(30px, -50px) scale(1.1);
  }

  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }

  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}
</style>
