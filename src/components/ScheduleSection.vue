<script setup>
import { ref } from 'vue'
import { schedule } from '../data/festival'

const activeIndex = ref(0)
</script>

<template>
  <section id="schedule" class="mx-auto max-w-6xl px-6 py-20">
    <h2 class="text-3xl font-extrabold uppercase sm:text-4xl">Schedule</h2>
    <div class="mt-8 flex flex-wrap gap-3" role="tablist">
      <button
        v-for="(day, index) in schedule"
        :key="day.day"
        role="tab"
        :aria-selected="index === activeIndex"
        :class="index === activeIndex ? 'bg-fuchsia-600 text-white' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'"
        class="rounded-full px-5 py-2 font-semibold transition"
        @click="activeIndex = index"
      >
        {{ day.day }} <span class="text-sm opacity-70">{{ day.date }}</span>
      </button>
    </div>
    <ul :key="activeIndex" class="mt-8 divide-y divide-white/10 rounded-2xl bg-slate-900" role="tabpanel">
      <li
        v-for="event in schedule[activeIndex].events"
        :key="event.time + event.artist"
        class="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:gap-8"
      >
        <span class="w-20 text-xl font-bold tabular-nums text-fuchsia-400">{{ event.time }}</span>
        <span class="flex-1 text-lg font-semibold">{{ event.artist }}</span>
        <span class="text-slate-400">{{ event.stage }}</span>
      </li>
    </ul>
  </section>
</template>
