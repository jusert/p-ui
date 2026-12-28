<script setup lang="ts">
import { useId, ref } from 'vue'
const props = defineProps<{
  label: string
  items: { value: string; label: string; disabled?: boolean }[]
}>()
const model = defineModel<string>({ required: true })
const id = useId()
const root = ref<HTMLElement>()
function onKey(event: KeyboardEvent) {
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const enabled = props.items.filter((item) => !item.disabled)
  let index = enabled.findIndex((item) => item.value === model.value)
  if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = enabled.length - 1
  else index = (index + (event.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length
  const next = enabled[index]
  if (next) {
    model.value = next.value
    root.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')[index]?.focus()
  }
}
</script>
<template>
  <div class="s-tabs" ref="root">
    <div class="s-tablist" role="tablist" :aria-label="label" @keydown="onKey">
      <button
        v-for="item in items"
        :key="item.value"
        :id="`${id}-${item.value}`"
        role="tab"
        :aria-selected="model === item.value"
        :aria-controls="`${id}-panel`"
        :tabindex="model === item.value ? 0 : -1"
        :disabled="item.disabled"
        @click="model = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <div
      :id="`${id}-panel`"
      class="s-tabpanel"
      role="tabpanel"
      :aria-labelledby="`${id}-${model}`"
      tabindex="0"
    >
      <slot :active="model" />
    </div>
  </div>
</template>
