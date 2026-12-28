<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ inheritAttrs: false })
defineProps<{
  label: string
  options: { value: string; label: string; disabled?: boolean }[]
  disabled?: boolean
  hint?: string
}>()
const model = defineModel<string>({ default: '' })
const id = useId()
</script>
<template>
  <div class="s-field">
    <label :for="id">{{ label }}</label>
    <select
      :id="id"
      v-model="model"
      class="s-select"
      :disabled="disabled"
      v-bind="$attrs"
      :aria-describedby="hint ? `${id}-help` : undefined"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
    <small v-if="hint" :id="`${id}-help`">{{ hint }}</small>
  </div>
</template>
