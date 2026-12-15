<script setup>
import { computed } from 'vue'
import { useNav } from '@slidev/client'
const { currentSlideNo } = useNav()
const section = computed(() => currentSlideNo.value <= 3 ? 'RUBÉN · HISTORY' : currentSlideNo.value <= 6 ? 'DANI · FICTION' : currentSlideNo.value <= 9 ? 'OLIVER · COLLECTIVE' : 'SOURCES')
</script>

<template>
  <footer class="deck-footer" :class="{ 'light-footer': [2, 5, 6, 8, 10].includes(currentSlideNo), 'red-footer': currentSlideNo === 4 }">
    <span>ONE MASK. THREE MEANINGS.</span>
    <span>{{ section }}</span>
    <span>{{ String(currentSlideNo).padStart(2, '0') }} / 10</span>
    <div class="deck-progress" :style="{ width: `${Math.min(currentSlideNo, 9) / 9 * 100}%` }" />
  </footer>
</template>
