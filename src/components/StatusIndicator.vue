<script setup lang="ts">
withDefaults(
  defineProps<{ status?: 'ready' | 'idle' | 'warning' | 'error' | 'info'; label: string }>(),
  { status: 'ready' },
)
</script>
<template>
  <span :class="['s-status', `s-status--${status}`]">
    <span class="s-status-dot" aria-hidden="true" />
    {{ label }}
  </span>
</template>
