<script setup lang="ts">
withDefaults(defineProps<{ size?: number; mono?: boolean }>(), { size: 38 })
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M5 38 23 7l9 15-5 9-4-7-8 14H5Z" :fill="mono ? 'currentColor' : 'var(--s-accent)'" />
    <path
      d="m31 25 12 13H24l5-8 4 5h3l-7-8 2-2Z"
      :fill="mono ? 'currentColor' : 'var(--s-secondary)'"
    />
  </svg>
</template>
