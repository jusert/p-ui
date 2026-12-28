<script setup lang="ts">
import { nextTick, ref, useId, watch } from 'vue'
import { X } from '@lucide/vue'
const props = defineProps<{ title: string; description?: string; panelClass?: string }>()
const open = defineModel<boolean>({ default: false })
const dialog = ref<HTMLDialogElement>()
const id = useId()
let trigger: HTMLElement | null = null
watch(
  open,
  async (value) => {
    await nextTick()
    if (value && !dialog.value?.open) {
      trigger = document.activeElement as HTMLElement
      dialog.value?.showModal()
    } else if (!value && dialog.value?.open) dialog.value.close()
  },
  { immediate: true },
)
function closed() {
  open.value = false
  trigger?.focus()
}
function backdrop(event: MouseEvent) {
  if (event.target !== dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    open.value = false
}
</script>
<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      :class="['s-dialog', panelClass]"
      :aria-labelledby="`${id}-title`"
      :aria-describedby="props.description ? `${id}-description` : undefined"
      @close="closed"
      @cancel.prevent="open = false"
      @click="backdrop"
    >
      <div class="s-dialog-head">
        <h2 :id="`${id}-title`">{{ title }}</h2>
        <button class="s-icon-button" aria-label="关闭对话框" @click="open = false">
          <X :size="18" />
        </button>
      </div>
      <p v-if="description" :id="`${id}-description`" class="s-dialog-description">
        {{ description }}
      </p>
      <slot />
      <div v-if="$slots.footer" class="s-dialog-footer"><slot name="footer" /></div>
    </dialog>
  </Teleport>
</template>
