<script setup lang="ts">
import Slider from './Slider.vue'
withDefaults(defineProps<{ label: string; disabled?: boolean; min?: number; max?: number }>(), {
  min: -180,
  max: 180,
})
const model = defineModel<number>({ default: 0 })
</script>
<template>
  <Slider v-model="model" :label="label" :min="min" :max="max" unit="°" :disabled="disabled" />
</template>
