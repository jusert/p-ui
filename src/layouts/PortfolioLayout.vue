<script setup lang="ts">
withDefaults(
  defineProps<{ title: string; description?: string; eyebrow?: string; heading?: 'h1' | 'h2' }>(),
  { eyebrow: 'PERSONAL WORKSPACE', heading: 'h2' },
)
</script>
<template>
  <div class="s-portfolio-layout">
    <header class="portfolio-heading">
      <div>
        <div class="eyebrow">{{ eyebrow }}</div>
        <component :is="heading" class="layout-title">{{ title }}</component>
        <p v-if="description">{{ description }}</p>
      </div>
      <div class="portfolio-actions"><slot name="actions" /></div>
    </header>
    <slot />
    <footer v-if="$slots.footer" class="portfolio-footer"><slot name="footer" /></footer>
  </div>
</template>
