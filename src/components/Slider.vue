<script setup lang="ts">
import { computed, useId } from 'vue'
const props = withDefaults(
  defineProps<{
    label: string
    min?: number
    max?: number
    step?: number
    unit?: string
    disabled?: boolean
    showLimits?: boolean
  }>(),
  { min: 0, max: 100, step: 1, unit: '', showLimits: true },
)
const model = defineModel<number>({ default: 0 })
const id = useId()
const percent = computed(() =>
  Math.max(0, Math.min(100, ((model.value - props.min) / (props.max - props.min)) * 100)),
)
</script>
<template>
  <div class="s-slider-field" :class="{ 'is-disabled': disabled }">
    <div class="s-slider-label">
      <label :for="id">{{ label }}</label>
      <output :for="id" class="mono" aria-live="off">
        {{ model.toFixed(step < 1 ? 1 : 0) }}
        <span>{{ unit }}</span>
      </output>
    </div>
    <input
      :id="id"
      v-model.number="model"
      class="s-slider"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :aria-valuetext="`${model} ${unit}`"
      :style="{ '--range-percent': `${percent}%` }"
    />
    <div v-if="showLimits" class="s-slider-limits mono">
      <span>{{ min }}{{ unit }}</span>
      <span>{{ max }}{{ unit }}</span>
    </div>
  </div>
</template>
