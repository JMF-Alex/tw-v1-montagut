<script setup>
defineProps({
  ticket: { type: Object, required: true },
})
</script>

<template>
  <article
    :class="
      ticket.recommended
        ? 'scale-100 border-fuchsia-500 bg-gradient-to-b from-fuchsia-700 to-purple-900 shadow-xl shadow-fuchsia-900/50 lg:scale-105'
        : 'border-white/10 bg-slate-900'
    "
    class="relative flex flex-col rounded-2xl border p-8 transition"
  >
    <span
      v-if="ticket.recommended"
      class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow-400 px-4 py-1 text-xs font-bold uppercase text-slate-900"
    >
      Recommended
    </span>
    <h3 class="text-xl font-bold">{{ ticket.name }}</h3>
    <p class="mt-4 text-5xl font-extrabold">{{ ticket.price }}<span class="text-2xl"> EUR</span></p>
    <ul class="mt-6 flex-1 space-y-3">
      <li v-for="perk in ticket.perks" :key="perk" class="flex gap-2">
        <span aria-hidden="true" class="text-fuchsia-300">&#10003;</span>
        {{ perk }}
      </li>
    </ul>
    <button
      type="button"
      :class="ticket.recommended ? 'bg-white text-purple-900 hover:bg-purple-100' : 'bg-fuchsia-600 hover:bg-fuchsia-500'"
      class="mt-8 rounded-full px-6 py-3 font-semibold transition"
    >
      Buy {{ ticket.name }}
    </button>
  </article>
</template>
