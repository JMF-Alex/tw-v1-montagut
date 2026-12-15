<script setup>
import { festival, socials } from '../data/festival'
</script>

<template>
  <footer class="border-t border-white/10 bg-slate-900 px-6 py-12 text-center">
    <p class="text-xl font-extrabold uppercase">{{ festival.name }}</p>
    <p class="mt-1 text-slate-400">{{ festival.location }} &middot; {{ festival.dates }}</p>
    <ul class="mt-6 flex flex-wrap justify-center gap-4">
      <li v-for="social in socials" :key="social.name">
        <a
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full border border-white/20 px-5 py-2 transition hover:border-fuchsia-500 hover:text-fuchsia-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400"
        >
          {{ social.name }}
        </a>
      </li>
    </ul>
    <p class="mt-8 text-sm text-slate-500">&copy; 2027 {{ festival.name }}. All rights reserved.</p>
  </footer>
</template>
