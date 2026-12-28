<script setup lang="ts">
withDefaults(defineProps<{ title: string; description?: string; heading?: 'h1' | 'h2' }>(), {
  heading: 'h2',
})
</script>
<template>
  <div class="s-workbench-layout">
    <header class="workbench-heading">
      <div>
        <component :is="heading" class="layout-title">{{ title }}</component>
        <p v-if="description">{{ description }}</p>
      </div>
      <slot name="actions" />
    </header>
    <div class="workbench-grid">
      <section class="workbench-stage" aria-label="实验可视化"><slot /></section>
      <aside class="workbench-controls" aria-label="实验参数"><slot name="controls" /></aside>
    </div>
    <footer v-if="$slots.footer" class="workbench-footer"><slot name="footer" /></footer>
  </div>
</template>
