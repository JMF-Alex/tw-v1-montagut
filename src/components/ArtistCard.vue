<script setup>
defineProps({
  artist: { type: Object, required: true },
})
</script>

<template>
  <article
    class="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-fuchsia-500"
  >
    <p v-if="artist.headliner" class="text-xs font-bold uppercase tracking-widest text-fuchsia-400">Headliner</p>
    <h3 :class="artist.headliner ? 'text-2xl' : 'text-xl'" class="mt-2 font-bold">{{ artist.name }}</h3>
    <p class="mt-1 text-slate-400">{{ artist.genre }}</p>
  </article>
</template>
