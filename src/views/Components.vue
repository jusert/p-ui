<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { ArrowRight, Check, Copy, Plus, RotateCcw, Search, Download, Trash2 } from '@lucide/vue'
import {
  Button,
  Input,
  Select,
  Slider,
  Tabs,
  Dialog,
  JointSlider,
  ParameterPanel,
  StatusIndicator,
  ProjectCard,
} from '../components'
import TerrainArt from '../components/TerrainArt.vue'
import { copyText } from '../lib/clipboard'
const emit = defineEmits<{ notify: [message: string] }>()
const tab = ref('controls'),
  loading = ref(false),
  dialog = ref(false),
  saved = ref(false)
const input = ref(''),
  invalid = ref('summit/'),
  password = ref(''),
  mode = ref('position'),
  disabledSelect = ref('pending')
const progress = ref(60),
  joint = ref(45),
  favorite = ref(false)
const demoName = ref('Summit workspace')
const nameError = ref('')
function resetParameters() {
  joint.value = 45
  progress.value = 60
}
let timer: ReturnType<typeof setTimeout>
function load() {
  loading.value = true
  timer = setTimeout(() => {
    loading.value = false
    emit('notify', '示例任务完成')
  }, 1400)
}
function save() {
  if (!demoName.value.trim()) {
    nameError.value = '请输入工作空间名称'
    return
  }
  dialog.value = false
  saved.value = true
  emit('notify', `已保存示例：${demoName.value}`)
}
onBeforeUnmount(() => clearTimeout(timer))
async function copy() {
  emit(
    'notify',
    (await copyText('<Button variant="primary" @click="save">保存更改</Button>'))
      ? '组件代码已复制'
      : '剪贴板不可用，请手动复制',
  )
}
</script>
<template>
  <div class="page-heading heading-with-action">
    <div>
      <div class="eyebrow">COMPONENTS / INTERACTIVE LIBRARY</div>
      <h1>从基础，构建可能。</h1>
      <p>可交互的组件与状态。用键盘 Tab 探索焦点，以方向键调节参数。</p>
    </div>
    <Button @click="copy">
      <Copy :size="15" />
      复制示例
    </Button>
  </div>
  <Tabs
    v-model="tab"
    label="组件分类"
    :items="[
      { value: 'controls', label: '基础控件' },
      { value: 'feedback', label: '反馈与导航' },
      { value: 'specialty', label: '特色组件' },
    ]"
  >
    <template #default="{ active }">
      <div v-if="active === 'controls'" class="component-catalog">
        <section class="panel catalog-panel">
          <header>
            <div>
              <span class="eyebrow">01 / ACTION</span>
              <h2>Button</h2>
            </div>
            <code>variant · size · loading</code>
          </header>
          <div class="catalog-body">
            <div class="demo-row">
              <span class="demo-label">VARIANTS</span>
              <div class="button-row">
                <Button variant="primary" @click="emit('notify', '主操作已触发')">
                  <Plus :size="16" />
                  创建项目
                </Button>
                <Button @click="emit('notify', '更改已保存')">
                  保存更改
                  <Check :size="15" />
                </Button>
                <Button variant="ghost" @click="emit('notify', '已取消示例操作')">取消</Button>
                <Button
                  variant="danger"
                  @click="emit('notify', '这是删除按钮状态示例，未删除任何数据')"
                >
                  <Trash2 :size="15" />
                  删除
                </Button>
              </div>
            </div>
            <div class="demo-row">
              <span class="demo-label">STATES</span>
              <div class="button-row">
                <Button variant="primary" :loading="loading" @click="load">
                  {{ loading ? '处理中' : '运行示例' }}
                  <ArrowRight v-if="!loading" :size="15" />
                </Button>
                <Button disabled>不可用</Button>
                <Button loading>加载中</Button>
                <Button size="sm" @click="emit('notify', '小尺寸按钮已触发')">
                  小尺寸
                  <Download :size="13" />
                </Button>
              </div>
            </div>
            <div class="code-inline">
              <code>
                &lt;Button variant="primary" :loading="loading"
                @click="run"&gt;运行示例&lt;/Button&gt;
              </code>
            </div>
          </div>
        </section>
        <div class="two-columns">
          <section class="panel catalog-panel">
            <header>
              <div>
                <span class="eyebrow">02 / TEXT ENTRY</span>
                <h2>Input</h2>
              </div>
              <code>v-model</code>
            </header>
            <div class="catalog-body field-stack">
              <Input
                v-model="input"
                label="项目名称"
                hint="支持中文、英文与数字。"
                placeholder="例如：Summit workspace"
              />
              <Input
                v-model="password"
                label="搜索项目"
                type="search"
                placeholder="搜索名称、标签…"
              >
                <template #prefix><Search :size="16" /></template>
              </Input>
              <Input
                v-model="invalid"
                label="项目标识"
                :error="
                  invalid && !/^[a-z0-9-]+$/.test(invalid)
                    ? '只能使用小写字母、数字和连字符。'
                    : undefined
                "
                hint="标识格式正确。"
              />
              <Input label="只读环境" model-value="production · 暂不可用" disabled />
            </div>
          </section>
          <section class="panel catalog-panel">
            <header>
              <div>
                <span class="eyebrow">03 / SELECTION</span>
                <h2>Select & Slider</h2>
              </div>
              <code>native controls</code>
            </header>
            <div class="catalog-body field-stack">
              <Select
                v-model="mode"
                label="控制模式"
                :options="[
                  { value: 'position', label: 'Position · 位置控制' },
                  { value: 'velocity', label: 'Velocity · 速度控制' },
                  { value: 'torque', label: 'Torque · 力矩控制（暂不可用）', disabled: true },
                ]"
                hint="可用键盘首字母定位选项。"
              />
              <Select
                v-model="disabledSelect"
                label="不可用的选项组"
                :options="[{ value: 'pending', label: '等待初始化' }]"
                disabled
              />
              <Slider v-model="progress" label="执行进度" unit="%" />
              <Slider :model-value="30" label="未启用" unit="%" disabled />
            </div>
          </section>
        </div>
      </div>
      <div v-else-if="active === 'feedback'" class="component-catalog">
        <section class="panel catalog-panel">
          <header>
            <div>
              <span class="eyebrow">04 / FEEDBACK</span>
              <h2>StatusIndicator</h2>
            </div>
            <code>status · label</code>
          </header>
          <div class="catalog-body">
            <div class="status-row">
              <StatusIndicator label="运行就绪" />
              <StatusIndicator status="idle" label="未连接" />
              <StatusIndicator status="warning" label="接近关节边界" />
              <StatusIndicator status="error" label="参数无效" />
              <StatusIndicator status="info" label="仿真模式" />
            </div>
            <p class="muted paragraph-gap">
              颜色配合文字传达状态；仅在真正的异步结果上使用实时通知，避免界面反复朗读。
            </p>
          </div>
        </section>
        <section class="panel catalog-panel">
          <header>
            <div>
              <span class="eyebrow">05 / OVERLAY</span>
              <h2>Dialog</h2>
            </div>
            <code>v-model · title</code>
          </header>
          <div class="catalog-body">
            <p class="secondary">原生模态对话框，支持 Esc 关闭、焦点约束与关闭后焦点恢复。</p>
            <div class="button-row paragraph-gap">
              <Button variant="primary" @click="dialog = true">
                创建工作空间
                <Plus :size="15" />
              </Button>
              <StatusIndicator v-if="saved" label="示例已保存" />
            </div>
          </div>
        </section>
        <section class="panel padded">
          <h2>Tabs / Sidebar / Header</h2>
          <p class="secondary paragraph-gap">
            上方分类使用 Tabs：← → 切换，Home / End 跳到首尾。左侧 Sidebar 和顶部 Header
            为实时使用的组件；窄屏时导航收进菜单，按 Esc 退出并恢复焦点。
          </p>
          <p class="muted paragraph-gap">
            组件不隐式持久化状态。页面业务负责保存、错误处理与路由。
          </p>
        </section>
      </div>
      <div v-else class="two-columns">
        <ParameterPanel title="ParameterPanel">
          <template #action>
            <button class="s-icon-button" aria-label="重置特色组件参数" @click="resetParameters">
              <RotateCcw :size="14" />
            </button>
          </template>
          <p class="muted">组合基础控件，保持单位、数值与交互一致。</p>
          <JointSlider v-model="joint" label="Joint 01 / 关节角度" />
          <Slider v-model="progress" label="控制增益 Kp" :max="200" :step="0.5" />
          <Select
            v-model="mode"
            label="控制模式"
            :options="[
              { value: 'position', label: '位置控制' },
              { value: 'velocity', label: '速度控制' },
            ]"
          />
          <template #footer>
            <StatusIndicator label="参数已同步" />
            <span class="mono">{{ joint }}° / {{ ((joint * Math.PI) / 180).toFixed(3) }} rad</span>
          </template>
        </ParameterPanel>
        <ProjectCard
          title="Summit workspace"
          description="一张连接探索与实践的项目卡片，支持封面、分类、标签与收藏。"
          category="PROJECT CARD"
          :tags="['Vue 3', 'Design System']"
          favoritable
          :favorite="favorite"
          @favorite="favorite = !favorite"
          @open="emit('notify', '这是可复用 ProjectCard 的示例')"
        >
          <template #cover><TerrainArt compact /></template>
        </ProjectCard>
      </div>
    </template>
  </Tabs>
  <Dialog
    v-model="dialog"
    title="创建工作空间"
    description="这是 Playground 的本地交互示例。名称只在当前组件状态中保留。"
  >
    <Input
      v-model="demoName"
      label="工作空间名称"
      :error="nameError"
      maxlength="80"
      @input="nameError = ''"
    />
    <template #footer>
      <Button @click="dialog = false">取消</Button>
      <Button variant="primary" @click="save">创建工作空间</Button>
    </template>
  </Dialog>
</template>
