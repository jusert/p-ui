<script setup lang="ts">
import { ArrowUpRight, Star } from '@lucide/vue'
defineProps<{
  title: string
  description: string
  category: string
  tags?: string[]
  favorite?: boolean
  favoritable?: boolean
}>()
defineEmits<{ open: []; favorite: [] }>()
</script>
<template>
  <article class="s-project-card">
    <div v-if="$slots.cover" class="s-project-cover"><slot name="cover" /></div>
    <div class="s-project-body">
      <div class="s-project-category">
        <span class="eyebrow">{{ category }}</span>
        <button
          v-if="favoritable"
          class="s-icon-button"
          :aria-label="`${favorite ? '取消收藏' : '收藏'} ${title}`"
          :aria-pressed="favorite"
          @click="$emit('favorite')"
        >
          <Star :size="16" :fill="favorite ? 'currentColor' : 'none'" />
        </button>
      </div>
      <h3>
        <button class="s-card-link" @click="$emit('open')">
          {{ title }}
          <ArrowUpRight :size="17" />
        </button>
      </h3>
      <p>{{ description }}</p>
      <div v-if="tags" class="s-tags">
        <span v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>
    </div>
  </article>
</template>
