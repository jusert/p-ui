<script setup lang="ts">
import { X, ArrowUpRight } from '@lucide/vue'
import BrandMark from './BrandMark.vue'
import { version } from '../generated/version'
import type { Component } from 'vue'
defineProps<{
  groups: {
    label: string
    items: { id: string; label: string; icon: Component; caption?: string }[]
  }[]
  current: string
  open?: boolean
}>()
defineEmits<{ navigate: [id: string]; close: [] }>()
</script>
<template>
  <aside
    id="summit-navigation"
    :class="['s-sidebar', { 'is-open': open }]"
    aria-label="Summit 导航"
  >
    <a class="s-brand" href="#overview" @click.prevent="$emit('navigate', 'overview')">
      <BrandMark />
      <div>
        <strong>summit</strong>
        <small>PERSONAL DESIGN SYSTEM</small>
      </div>
    </a>
    <button class="s-icon-button sidebar-close" aria-label="关闭导航" @click="$emit('close')">
      <X :size="18" />
    </button>
    <nav aria-label="设计系统">
      <div v-for="group in groups" :key="group.label" class="s-nav-group">
        <div class="s-nav-label">{{ group.label }}</div>
        <a
          v-for="item in group.items"
          :key="item.id"
          :href="`#${item.id}`"
          :class="['s-nav-item', { active: current === item.id }]"
          :aria-current="current === item.id ? 'page' : undefined"
          @click.prevent="$emit('navigate', item.id)"
        >
          <component :is="item.icon" :size="17" />
          <span>{{ item.label }}</span>
          <small v-if="item.caption">{{ item.caption }}</small>
        </a>
      </div>
    </nav>
    <div class="s-sidebar-bottom">
      <div class="sidebar-note">
        <BrandMark :size="25" mono />
        <span>持续探索，向上生长。</span>
      </div>
      <button class="sidebar-doc-link" @click="$emit('navigate', 'docs')">
        <span>设计与使用文档</span>
        <ArrowUpRight :size="15" />
      </button>
      <div class="sidebar-version mono">
        <span>SUMMIT / v{{ version }}</span>
        <span class="version-dot" />
      </div>
    </div>
  </aside>
</template>
