<script setup>
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <svg class="cellar-art" viewBox="0 0 320 230" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="`${id}-wood`" x1="0" x2="90" gradientUnits="userSpaceOnUse">
        <stop stop-color="#63574b" /><stop offset=".35" stop-color="#c5b495" /><stop offset=".7" stop-color="#998469" /><stop offset="1" stop-color="#51473f" />
      </linearGradient>
      <linearGradient :id="`${id}-light`" x1="265" y1="10" x2="80" y2="220" gradientUnits="userSpaceOnUse">
        <stop stop-color="#f5f0e5" stop-opacity=".38" /><stop offset="1" stop-color="#f5f0e5" stop-opacity="0" />
      </linearGradient>
      <g :id="`${id}-barrel`">
        <path d="M12 17Q-1 67 12 114Q45 136 78 114Q91 67 78 17Z" :fill="`url(#${id}-wood)`" stroke="#191a1b" stroke-width="2" />
        <g stroke="#51473f" stroke-width="1.3">
          <path d="M25 25Q15 70 25 122M39 28Q35 75 39 126M53 28Q56 74 53 126M66 24Q76 73 66 121" />
        </g>
        <ellipse cx="45" cy="17" rx="33" ry="12" fill="#c5b495" stroke="#191a1b" stroke-width="2" />
        <ellipse cx="45" cy="17" rx="26" ry="7" stroke="#78664f" />
        <path d="M29 11L60 23M21 17L46 27M44 6L68 16" stroke="#78664f" stroke-width="1" />
        <g fill="#343332" stroke="#191a1b" stroke-width="1.5">
          <path d="M7 39Q45 59 83 39L85 48Q45 69 5 48Z" />
          <path d="M5 88Q45 109 85 88L83 97Q45 118 7 97Z" />
        </g>
        <path d="M13 41Q45 57 77 41M12 90Q45 107 78 90" stroke="#c9c4ba" stroke-opacity=".65" />
        <g fill="#c9c4ba"><circle cx="19" cy="49" r="1.5" /><circle cx="70" cy="49" r="1.5" /><circle cx="18" cy="99" r="1.5" /><circle cx="71" cy="99" r="1.5" /></g>
      </g>
    </defs>
    <path d="M0 0H320V230H0Z" fill="#191a1b" />
    <path d="M25 206V108C25 7 294 7 294 108V206" stroke="#726b60" stroke-width="17" />
    <path d="M39 200V110C39 28 280 28 280 110V200" stroke="#353536" stroke-width="2" />
    <g stroke="#191a1b" stroke-width="3">
      <path d="M19 141H39M19 181H39M281 141H303M281 181H303M41 56L55 70M79 29L88 47M129 16L132 34M184 15L181 34M237 29L228 47M277 57L263 71" />
    </g>
    <path d="M0 210L167 171L320 211V230H0Z" fill="#292829" />
    <path d="M12 229L157 181M308 229L171 181" stroke="#514b43" />
    <path class="cellar-light" d="M259 24L299 34L222 218L38 208Z" :fill="`url(#${id}-light)`" />
    <g class="cellar-powder">
      <ellipse cx="169" cy="204" rx="124" ry="13" fill="#000" opacity=".35" />
      <use :href="`#${id}-barrel`" transform="translate(130 63) scale(.91)" />
      <use :href="`#${id}-barrel`" transform="translate(45 102) scale(.86)" />
      <use :href="`#${id}-barrel`" transform="translate(187 104) scale(.84)" />
    </g>
    <path d="M168 77C149 57 197 48 228 68S275 91 291 68" stroke="#d7cdbb" stroke-width="1.7" />
    <path class="cellar-fuse" d="M291 68C275 91 251 84 228 68S181 55 174 62" pathLength="1" stroke="#ff8b89" stroke-width="2.3" />
    <g class="cellar-ember" stroke="#ff8b89" stroke-width="1.6">
      <path d="M286 63L296 73M286 73L296 63M291 60V76M283 68H299" />
      <circle cx="291" cy="68" r="2" fill="#f5f0e5" stroke="none" />
    </g>
    <path d="M5 5H30M5 5V30M315 225H290M315 225V200" stroke="#a92331" stroke-width="2" />
  </svg>
</template>
