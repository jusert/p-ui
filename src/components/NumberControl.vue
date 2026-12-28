<script setup lang="ts">
import { computed, useId } from 'vue'
const props = withDefaults(
  defineProps<{
    label: string
    modelValue: number
    min: number
    max: number
    step?: number
    unit?: string
    disabled?: boolean
  }>(),
  { step: 1, unit: '' },
)
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
const id = useId()
const percent = computed(() =>
  Math.max(0, Math.min(100, ((props.modelValue - props.min) / (props.max - props.min)) * 100)),
)
function update(event: Event) {
  const value = Number((event.target as HTMLInputElement).value)
  if (Number.isFinite(value)) emit('update:modelValue', value)
}
</script>
<template>
  <div class="s-number-control">
    <div class="s-number-control-label">
      <label :for="`${id}-number`">{{ label }}</label>
      <div>
        <input
          :id="`${id}-number`"
          type="number"
          :value="modelValue"
          :min="min"
          :max="max"
          :step="step"
          :disabled="disabled"
          :aria-label="label"
          @change="update"
        />
        <span>{{ unit }}</span>
      </div>
    </div>
    <input
      class="s-slider"
      type="range"
      :aria-label="`${label} 滑块`"
      :aria-valuetext="`${modelValue} ${unit}`"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :style="{ '--range-percent': `${percent}%` }"
      @input="update"
    />
  </div>
</template>
