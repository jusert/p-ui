<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    label: string
    hint?: string
    error?: string
    disabled?: boolean
    placeholder?: string
    type?: string
  }>(),
  { type: 'text' },
)
const model = defineModel<string>({ default: '' })
const id = useId()
</script>
<template>
  <div class="s-field">
    <label :for="id">{{ label }}</label>
    <div class="s-input-wrap">
      <slot name="prefix" />
      <input
        :id="id"
        v-model="model"
        v-bind="$attrs"
        :type="type"
        :disabled="disabled"
        :placeholder="placeholder"
        class="s-input"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error || hint ? `${id}-help` : undefined"
      />
    </div>
    <small v-if="error || hint" :id="`${id}-help`" :class="{ 's-error': error }">
      {{ error || hint }}
    </small>
  </div>
</template>
