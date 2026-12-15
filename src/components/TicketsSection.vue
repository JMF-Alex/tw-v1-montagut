<script setup>
import { tickets } from '../data/festival'
import TicketCard from './TicketCard.vue'
</script>

<template>
  <section id="tickets" class="mx-auto max-w-6xl px-6 py-20">
    <h2 class="text-3xl font-extrabold uppercase sm:text-4xl">Tickets</h2>
    <div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
      <TicketCard v-for="ticket in tickets" :key="ticket.id" :ticket="ticket" />
    </div>
  </section>
</template>
