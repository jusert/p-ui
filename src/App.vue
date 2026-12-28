<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { ArrowUpRight, Code2, Check, X } from '@lucide/vue'
import { Sidebar, Header, Button, Dialog, StatusIndicator } from './components'
import { groups, pages, readPage } from './lib/navigation'
import { copyText } from './lib/clipboard'
import Overview from './views/Overview.vue'
import Foundations from './views/Foundations.vue'
import Components from './views/Components.vue'
import Layouts from './views/Layouts.vue'
import Toolbox from './views/Toolbox.vue'
import Robotics from './views/Robotics.vue'
import Docs from './views/Docs.vue'
const page = ref(readPage())
const mobileOpen = ref(false)
const codeOpen = ref(false)
const notification = ref('')
const title = computed(() => pages.find((item) => item.id === page.value)?.label || '概览')
let timer: ReturnType<typeof setTimeout>
function notify(message: string) {
  notification.value = message
  clearTimeout(timer)
  timer = setTimeout(() => (notification.value = ''), 4000)
}
async function changed() {
  page.value = readPage()
  mobileOpen.value = false
  document.title = `${title.value} · Summit Design System`
  window.scrollTo({ top: 0, behavior: 'instant' })
  await nextTick()
  document.getElementById('main-content')?.focus({ preventScroll: true })
}
function navigate(id: string) {
  if (page.value === id) {
    mobileOpen.value = false
    return
  }
  location.hash = id
}
function focusMain() {
  document.getElementById('main-content')?.focus()
}
function closeMobile(event?: KeyboardEvent) {
  if (event && event.key !== 'Escape') return
  if (mobileOpen.value) {
    mobileOpen.value = false
    nextTick(() => document.querySelector<HTMLButtonElement>('.mobile-menu')?.focus())
  }
}
function trapMobile(event: KeyboardEvent) {
  if (!mobileOpen.value || event.key !== 'Tab') return
  const focusables = [
    ...document.querySelectorAll<HTMLElement>('.s-sidebar a, .s-sidebar button'),
  ].filter((el) => el.getClientRects().length)
  const first = focusables[0],
    last = focusables[focusables.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}
async function openMobile() {
  mobileOpen.value = true
  await nextTick()
  document.querySelector<HTMLButtonElement>('.sidebar-close')?.focus()
}
function resized() {
  if (window.innerWidth > 960) mobileOpen.value = false
}
window.addEventListener('hashchange', changed)
window.addEventListener('keydown', closeMobile)
window.addEventListener('keydown', trapMobile)
window.addEventListener('resize', resized)
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', changed)
  window.removeEventListener('keydown', closeMobile)
  window.removeEventListener('keydown', trapMobile)
  window.removeEventListener('resize', resized)
  clearTimeout(timer)
})
const quickstart = `/* 1. Import the framework-independent theme */\n@import 'summit-design-system/theme/summit.css';\n@import 'summit-design-system/fonts.css';\n@import 'summit-design-system/styles.css';\n\n/* 2. Use semantic tokens in any framework */\n.my-panel {\n  background: var(--s-surface);\n  color: var(--s-text);\n  border: 1px solid var(--s-border);\n  border-radius: var(--s-radius-md);\n}`
async function copyCode() {
  notify((await copyText(quickstart)) ? '接入代码已复制' : '无法访问剪贴板，请手动选择代码复制')
}
</script>
<template>
  <a class="skip-link" href="#main-content" @click.prevent="focusMain">跳到主内容</a>
  <div class="app-shell" :class="{ 'nav-is-open': mobileOpen }">
    <div v-if="mobileOpen" class="nav-overlay" aria-hidden="true" @click="closeMobile()" />
    <Sidebar
      :groups="groups"
      :current="page"
      :open="mobileOpen"
      @navigate="navigate"
      @close="closeMobile()"
    />
    <div class="main-shell" :inert="mobileOpen || undefined">
      <Header :title="title" @menu="openMobile">
        <StatusIndicator label="本地 Playground" />
        <span class="header-divider" />
        <Button size="sm" variant="ghost" @click="codeOpen = true">
          <Code2 :size="15" />
          接入主题
        </Button>
      </Header>
      <main id="main-content" tabindex="-1">
        <Overview v-if="page === 'overview'" @navigate="navigate" />
        <Foundations
          v-else-if="['brand', 'colors', 'typography'].includes(page)"
          :page="page"
          @notify="notify"
        />
        <Components v-else-if="page === 'components'" @notify="notify" />
        <Layouts v-else-if="page === 'layouts'" @navigate="navigate" />
        <Toolbox v-else-if="page === 'toolbox'" @notify="notify" @navigate="navigate" />
        <Robotics v-else-if="page === 'robotics'" />
        <Docs v-else @navigate="navigate" />
        <footer class="site-footer">
          <span class="footer-brand mono">
            SUMMIT
            <span>/</span>
            PERSONAL DESIGN SYSTEM
          </span>
          <span>
            探索未知 · 持续学习 · 攀登高峰
            <ArrowUpRight :size="12" />
          </span>
        </footer>
      </main>
    </div>
  </div>
  <Dialog
    v-model="codeOpen"
    title="接入 Summit"
    description="使用纯 CSS 变量接入任意框架，或使用 Vue 组件适配器。"
  >
    <pre class="code-block">{{ quickstart }}</pre>
    <template #footer>
      <Button @click="codeOpen = false">关闭</Button>
      <Button variant="primary" @click="copyCode">复制代码</Button>
    </template>
  </Dialog>
  <div class="toast-region" role="status" aria-live="polite">
    <div v-if="notification" class="toast">
      <Check :size="16" />
      <span>{{ notification }}</span>
      <button class="s-icon-button" aria-label="关闭通知" @click="notification = ''">
        <X :size="15" />
      </button>
    </div>
  </div>
</template>
