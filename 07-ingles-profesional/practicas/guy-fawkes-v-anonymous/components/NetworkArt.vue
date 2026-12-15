<script setup>
import { useId } from 'vue'
const id = useId()
const participants = [[49, 40], [217, 14], [365, 53], [30, 213], [202, 241], [365, 213]]
const connections = [
  'M77 76L245 50', 'M245 50L393 89', 'M77 76L58 249',
  'M393 89L393 249', 'M58 249L230 277', 'M230 277L393 249',
  'M77 76L230 277', 'M245 50L393 249', 'M58 249L393 89',
]
</script>

<template>
  <svg class="network-art" viewBox="0 0 460 340" fill="none" aria-hidden="true">
    <defs>
      <g :id="`${id}-participant`">
        <path d="M1 71L6 46L15 34H41L50 46L55 71Z" fill="#292a2b" stroke="#726b60" />
        <path d="M10 38L9 22Q10 1 28 1Q46 1 47 22L46 38L37 49H19Z" fill="#0d0e0f" stroke="#c9c4ba" stroke-width="1.2" />
        <path d="M15 20Q28 10 41 20L39 34Q37 43 28 47Q19 43 17 34Z" fill="#f5f0e5" />
        <path d="M18 22L24 24M32 24L38 22M19 28L24 29M32 29L37 28M22 35Q28 40 34 35M27 40L28 43L30 40" stroke="#191a1b" stroke-width="2" stroke-linecap="round" />
        <path d="M6 57L17 48M39 48L50 57M21 52L28 65L35 52" stroke="#726b60" />
        <path d="M0 6V0H8M48 0H56V6M0 65V73H8M48 73H56V65" stroke="#ff8b89" stroke-width="1.2" />
      </g>
    </defs>
    <g stroke="#c9c4ba" stroke-opacity=".14">
      <path d="M12 23H151V114H12ZM183 0H300V104H183ZM333 34H451V143H333ZM1 193H128V315H1ZM173 216H298V338H173ZM333 192H457V314H333Z" />
      <path d="M125 23V114M183 87H300M333 127H451M1 299H128M173 322H298M441 192V314" />
    </g>
    <path d="M101 117L146 102L134 135L88 151ZM295 180L333 165L321 195L283 209Z" fill="#a92331" opacity=".65" />
    <g class="network-links" stroke="#ff8b89" stroke-width="1.4" opacity=".65">
      <path v-for="(connection, i) in connections" :key="connection" :d="connection" pathLength="1" :style="{ animationDelay: `${(i % 3) * 120}ms` }" />
    </g>
    <g class="network-participants">
      <g v-for="([x, y], i) in participants" :key="i" class="network-participant" :transform="`translate(${x} ${y})`">
        <use :href="`#${id}-participant`" :style="{ animationDelay: `${(i % 3) * 110}ms` }" />
      </g>
    </g>
    <g stroke="#c9c4ba" opacity=".45">
      <path d="M139 54H162M150 43V65M310 267H333M322 256V278M148 192H156M152 188V196" />
    </g>
  </svg>
</template>
