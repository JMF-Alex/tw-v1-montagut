<script setup>
import { artists } from '../data/festival'
import ArtistCard from './ArtistCard.vue'
</script>

<template>
  <section id="lineup" class="mx-auto max-w-6xl px-6 py-20">
    <h2 class="text-3xl font-extrabold uppercase sm:text-4xl">Lineup</h2>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ArtistCard v-for="artist in artists" :key="artist.id" :artist="artist" />
    </div>
  </section>
</template>
