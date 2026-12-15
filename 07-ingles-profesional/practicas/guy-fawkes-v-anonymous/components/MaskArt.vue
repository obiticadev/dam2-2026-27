<script setup>
defineProps({ outlined: Boolean })
</script>

<template>
  <svg class="mask-art" :class="{ outlined }" viewBox="0 0 360 460" fill="none" aria-hidden="true">
    <path class="mask-shadow" d="M66 61Q180-10 294 61L305 199Q307 345 180 437Q53 345 55 199Z" />
    <path class="mask-face" d="M66 48Q180-20 294 48L305 186Q307 332 180 424Q53 332 55 186Z" />
    <path class="mask-plane" d="M180 24Q250 12 294 48L305 186Q307 332 180 424Z" />
    <g class="mask-lines" stroke-linecap="round" stroke-linejoin="round">
      <path d="M79 111Q114 72 155 108M205 108Q246 72 281 111" stroke-width="12" />
      <path d="M76 153Q113 119 153 153Q119 171 76 153ZM207 153Q247 119 284 153Q242 171 207 153Z" stroke-width="5" class="mask-eyes" />
      <path d="M175 146L156 213Q178 231 204 213L190 185" stroke-width="5" />
      <path d="M79 211Q95 273 133 278M281 211Q265 273 227 278" stroke-width="4" />
      <path d="M89 258Q129 305 180 275Q231 305 271 258Q239 324 180 307Q121 324 89 258Z" class="mask-eyes" stroke-width="3" />
      <path d="M134 326Q180 348 226 326M166 353L180 390L194 353" stroke-width="6" />
    </g>
    <path class="mask-blush" d="M80 185Q113 174 130 200Q102 219 80 198ZM230 200Q249 174 280 185L280 198Q254 219 230 200Z" />
    <path class="mask-trace" d="M66 48Q180-20 294 48L305 186Q307 332 180 424Q53 332 55 186Z" pathLength="1" />
  </svg>
</template>
