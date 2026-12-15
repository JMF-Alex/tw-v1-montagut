<script setup>
import { festival } from '../data/festival'
import CountdownTimer from './CountdownTimer.vue'
</script>

<template>
  <header
    class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-800 to-indigo-950 px-6 text-center"
  >
    <p class="text-sm font-semibold uppercase tracking-widest text-fuchsia-200 sm:text-base">
      {{ festival.location }}
    </p>
    <h1 class="mt-4 text-5xl font-extrabold uppercase tracking-tight sm:text-7xl lg:text-8xl">
      {{ festival.name }}
    </h1>
    <p class="mt-4 text-lg text-purple-100 sm:text-2xl">{{ festival.tagline }}</p>
    <p class="mt-8 rounded-full border border-white/40 px-6 py-2 text-lg font-semibold sm:text-xl">
      {{ festival.dates }}
    </p>
    <CountdownTimer :target="festival.startDate" />
  </header>
</template>
