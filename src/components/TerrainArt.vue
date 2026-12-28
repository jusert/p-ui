<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const contours = Array.from({ length: 15 }, (_, index) => index)
</script>
<template>
  <svg class="terrain-art" viewBox="0 0 600 350" fill="none" aria-hidden="true">
    <g stroke="var(--s-border)" stroke-width="1">
      <path
        v-for="i in contours"
        :key="i"
        :d="`M ${-90 + i * 10} ${310 - i * 8} C ${90 + i * 12} ${295 - i * 13}, ${85 + i * 13} ${118 - i * 5}, ${261 + i * 7} ${64 + i * 4} S ${425 + i * 16} ${138 + i * 5}, ${620 + i * 6} ${27 + i * 19}`"
      />
      <path
        v-for="i in 6"
        :key="`b${i}`"
        :d="`M ${-20 + i * 18} 380 C ${120 + i * 10} ${272 + i * 2}, ${250 + i * 12} ${235 - i * 3}, ${600 + i * 10} ${200 + i * 21}`"
      />
    </g>
    <path
      d="m84 285 135-77 47 15 84-115 58 39 86-64"
      stroke="var(--s-accent)"
      stroke-width="1.5"
      stroke-dasharray="4 6"
    />
    <path d="m261 222 88-114 59 39" stroke="var(--s-secondary)" stroke-width="1.5" />
    <circle cx="350" cy="108" r="5" fill="var(--s-accent)" />
    <circle cx="350" cy="108" r="13" stroke="var(--s-border)" />
    <path d="M350 83v-16m-8 8h16" stroke="var(--s-muted)" />
    <g
      v-if="!compact"
      fill="var(--s-muted)"
      font-family="Consolas, monospace"
      font-size="9"
      letter-spacing="1"
    >
      <text x="375" y="83">SUMMIT / 01</text>
      <text x="34" y="322">EXPLORE → LEARN → BUILD</text>
    </g>
  </svg>
</template>
