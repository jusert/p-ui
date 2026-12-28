<script setup lang="ts">
import { ChevronRight, Menu } from '@lucide/vue'
defineProps<{ title: string }>()
defineEmits<{ menu: [] }>()
</script>
<template>
  <header class="s-header">
    <div class="s-breadcrumb">
      <button class="s-icon-button mobile-menu" aria-label="打开导航" @click="$emit('menu')">
        <Menu :size="20" />
      </button>
      <span>Design system</span>
      <ChevronRight :size="13" />
      <strong>{{ title }}</strong>
    </div>
    <div class="s-header-actions"><slot /></div>
  </header>
</template>
