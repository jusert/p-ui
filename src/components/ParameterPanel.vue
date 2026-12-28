<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'
defineProps<{ title: string; description?: string }>()
</script>
<template>
  <section class="s-parameter-panel">
    <header>
      <span>
        <SlidersHorizontal :size="16" />
        {{ title }}
      </span>
      <slot name="action" />
    </header>
    <div class="s-parameter-body">
      <p v-if="description" class="muted">{{ description }}</p>
      <slot />
    </div>
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </section>
</template>
