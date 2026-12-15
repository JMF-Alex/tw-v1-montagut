<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  target: { type: String, required: true },
})

const remaining = ref(0)
let timerId = null

const update = () => {
  remaining.value = Math.max(0, new Date(props.target).getTime() - Date.now())
}

const units = computed(() => {
  const total = Math.floor(remaining.value / 1000)
  return [
    { label: 'Days', value: Math.floor(total / 86400) },
    { label: 'Hours', value: Math.floor((total % 86400) / 3600) },
    { label: 'Minutes', value: Math.floor((total % 3600) / 60) },
    { label: 'Seconds', value: total % 60 },
  ]
})

onMounted(() => {
  update()
  timerId = setInterval(update, 1000)
})

onUnmounted(() => {
  clearInterval(timerId)
})
</script>

<template>
  <div class="mt-10 grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Time left until the festival">
    <div
      v-for="unit in units"
      :key="unit.label"
      class="w-16 rounded-xl bg-black/30 p-3 backdrop-blur sm:w-24 sm:p-4"
    >
      <p class="text-2xl font-bold tabular-nums sm:text-4xl">{{ String(unit.value).padStart(2, '0') }}</p>
      <p class="text-[10px] uppercase tracking-wider text-purple-200 sm:text-xs">{{ unit.label }}</p>
    </div>
  </div>
</template>
