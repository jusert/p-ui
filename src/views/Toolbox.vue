<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Search,
  Star,
  ArrowRight,
  Plus,
  Wrench,
  GitBranch,
  Sparkles,
  Boxes,
  Code2,
  BookOpen,
} from '@lucide/vue'
import {
  Button,
  Input,
  Select,
  Tabs,
  Dialog,
  ProjectCard,
  PortfolioLayout,
  StatusIndicator,
} from '../components'
import TerrainArt from '../components/TerrainArt.vue'
import ArmScene from '../components/ArmScene.vue'
const emit = defineEmits<{ notify: [message: string]; navigate: [id: string] }>()
type Resource = {
  id: string
  title: string
  description: string
  category: string
  tags: string[]
  url: string
  icon: typeof Sparkles
}
const resources = ref<Resource[]>([
  {
    id: 'chatgpt',
    title: 'ChatGPT',
    description: '对话、推理与日常创作的 AI 工作空间。',
    category: 'assistants',
    tags: ['AI', '对话'],
    url: 'https://chatgpt.com/',
    icon: Sparkles,
  },
  {
    id: 'claude',
    title: 'Claude',
    description: '长文本理解、分析与代码协作。',
    category: 'assistants',
    tags: ['AI', '编程'],
    url: 'https://claude.ai/',
    icon: Sparkles,
  },
  {
    id: 'huggingface',
    title: 'Hugging Face',
    description: '发现开放模型、数据集与社区应用。',
    category: 'models',
    tags: ['模型', '数据集'],
    url: 'https://huggingface.co/',
    icon: Boxes,
  },
  {
    id: 'github',
    title: 'GitHub',
    description: '代码托管、开源协作与工程实践。',
    category: 'platforms',
    tags: ['代码', '开源'],
    url: 'https://github.com/',
    icon: Code2,
  },
  {
    id: 'arxiv',
    title: 'arXiv',
    description: '查阅论文，跟进技术与科研进展。',
    category: 'research',
    tags: ['论文', '科研'],
    url: 'https://arxiv.org/',
    icon: BookOpen,
  },
  {
    id: 'ollama',
    title: 'Ollama',
    description: '在本地运行和管理开放语言模型。',
    category: 'models',
    tags: ['本地', '推理'],
    url: 'https://ollama.com/',
    icon: Boxes,
  },
])
const favorites = ref(new Set<string>(['chatgpt', 'huggingface']))
const search = ref(''),
  category = ref('all'),
  tab = ref('all'),
  addOpen = ref(false),
  detailOpen = ref(false)
const detail = ref({ title: '', description: '', tags: [] as string[] })
const linkName = ref(''),
  linkUrl = ref(''),
  formError = ref('')
const categories = [
  { value: 'all', label: '全部分类' },
  { value: 'assistants', label: 'AI 助手' },
  { value: 'models', label: '模型资源' },
  { value: 'platforms', label: '开发平台' },
  { value: 'research', label: '科研与评测' },
]
const visible = computed(() =>
  resources.value.filter(
    (item) =>
      (category.value === 'all' || item.category === category.value) &&
      (tab.value !== 'favorites' || favorites.value.has(item.id)) &&
      `${item.title} ${item.description} ${item.tags.join(' ')}`
        .toLowerCase()
        .includes(search.value.toLowerCase().trim()),
  ),
)
const projects = [
  {
    title: 'miniDive',
    description: '本地视觉桌面与浏览器智能体，连接推理与实际操作。',
    tags: ['Python', '视觉智能体'],
    category: 'AI AGENT',
  },
  {
    title: 'RAGSYS',
    description: '面向设备检修的本地多模态知识系统与有依据的问答。',
    tags: ['RAG', 'FastAPI', 'Vue'],
    category: 'KNOWLEDGE SYSTEM',
  },
  {
    title: 'PromptMS',
    description: '个人提示词管理工具，支持结构化管理与版本控制。',
    tags: ['Prompt', 'Vue', 'SQLite'],
    category: 'DEVELOPER TOOL',
  },
]
function favorite(id: string) {
  const next = new Set(favorites.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  favorites.value = next
}
function addLink() {
  if (!linkName.value.trim()) {
    formError.value = '请输入网址名称。'
    return
  }
  try {
    const url = new URL(linkUrl.value)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password)
      throw new Error()
    resources.value.push({
      id: `custom-${Date.now()}`,
      title: linkName.value.trim(),
      description: '本次原型会话添加的网址。',
      category: 'platforms',
      tags: ['自定义'],
      url: url.href,
      icon: Wrench,
    })
    addOpen.value = false
    linkName.value = ''
    linkUrl.value = ''
    formError.value = ''
    search.value = ''
    category.value = 'all'
    tab.value = 'all'
    emit('notify', '网址已添加至本次原型会话')
  } catch {
    formError.value = '请输入有效的 HTTP / HTTPS 网址，不包含用户名或密码。'
  }
}
function showProject(project: (typeof projects)[number]) {
  detail.value = project
  detailOpen.value = true
}
function resetSearch() {
  search.value = ''
  category.value = 'all'
  tab.value = 'all'
}
</script>
<template>
  <div class="prototype-label">
    <span class="eyebrow">APPLICATION PREVIEW / 01</span>
    <StatusIndicator status="info" label="独立设计原型 · 状态仅保留于本页" />
  </div>
  <PortfolioLayout
    heading="h1"
    title="你的下一次探索，从这里开始。"
    description="常用资源、正在构建的项目，以及值得深入的实验。"
    eyebrow="TOOLBOX WEB / PERSONAL WORKSPACE"
  >
    <template #actions>
      <Button variant="primary" @click="addOpen = true">
        <Plus :size="15" />
        添加网址
      </Button>
    </template>
    <div class="toolbox-search">
      <Input
        v-model="search"
        label="搜索资源"
        type="search"
        placeholder="搜索网站、资源、标签…"
        maxlength="200"
      >
        <template #prefix><Search :size="17" /></template>
      </Input>
      <Select v-model="category" label="资源分类" :options="categories" />
      <Button variant="ghost" @click="resetSearch">重置</Button>
    </div>
    <div class="section-gap">
      <Tabs
        v-model="tab"
        label="资源视图"
        :items="[
          { value: 'all', label: '全部资源' },
          { value: 'favorites', label: `我的收藏 (${favorites.size})` },
        ]"
      >
        <div class="resource-count" role="status">
          {{ visible.length }} 个资源
          <span>点击星标管理本次会话收藏</span>
        </div>
        <div v-if="visible.length" class="resource-grid">
          <article v-for="item in visible" :key="item.id" class="resource-card">
            <div class="resource-card-top">
              <span class="resource-icon"><component :is="item.icon" :size="22" /></span>
              <button
                class="s-icon-button"
                :aria-label="`${favorites.has(item.id) ? '取消收藏' : '收藏'} ${item.title}`"
                :aria-pressed="favorites.has(item.id)"
                @click="favorite(item.id)"
              >
                <Star :size="16" :fill="favorites.has(item.id) ? 'currentColor' : 'none'" />
              </button>
            </div>
            <h3>
              <a :href="item.url" target="_blank" rel="noopener noreferrer">
                {{ item.title }}
                <ArrowRight :size="15" />
              </a>
            </h3>
            <p>{{ item.description }}</p>
            <div class="s-tags">
              <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
            </div>
          </article>
        </div>
        <div v-else class="empty-state">
          <Search :size="28" />
          <h3>还没有匹配的资源</h3>
          <p>尝试其他关键词或切换分类。</p>
          <Button @click="resetSearch">清空筛选</Button>
        </div>
      </Tabs>
    </div>
    <section class="overview-section">
      <header class="section-heading">
        <div>
          <span class="section-number mono">01</span>
          <h2>正在构建</h2>
          <span class="section-subtitle">SELECTED PROJECTS</span>
        </div>
        <span class="muted small-text">来自现有项目清单</span>
      </header>
      <div class="project-grid">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.title"
          v-bind="project"
          @open="showProject(project)"
        >
          <template #cover>
            <TerrainArt v-if="index !== 1" compact />
            <svg v-else viewBox="0 0 300 148" fill="none" aria-hidden="true">
              <path
                d="M45 40h60v68H45zM195 40h60v68h-60zM120 56h60v38h-60z"
                stroke="var(--s-control-border)"
              />
              <path d="M105 74h15m60 0h15" stroke="var(--s-accent)" />
              <path
                d="M56 52h36m-36 10h27m-27 10h30m112-20h36m-36 10h27m-27 10h30"
                stroke="var(--s-border)"
              />
              <circle cx="150" cy="75" r="8" stroke="var(--s-secondary)" />
            </svg>
          </template>
        </ProjectCard>
      </div>
    </section>
    <section class="toolbox-lab-callout panel">
      <div class="lab-preview">
        <ArmScene :angles="[50, 65, 130, -65]" :workspace="false" compact />
      </div>
      <div>
        <span class="eyebrow">INTERACTIVE LABORATORY</span>
        <h2>从理解原理，到亲手验证。</h2>
        <p>在 Robotics Lab 中，探索空间变换与双臂运动学。</p>
        <Button variant="ghost" @click="emit('navigate', 'robotics')">
          <GitBranch :size="15" />
          进入实验原型
          <ArrowRight :size="15" />
        </Button>
      </div>
    </section>
    <template #footer>
      <span>Toolbox Web / Summit preview</span>
      <span>原网站收藏与数据保持独立</span>
    </template>
  </PortfolioLayout>
  <Dialog
    v-model="addOpen"
    title="添加网址"
    description="仅添加到当前原型会话。不会写入现有 Toolbox Web 或浏览器持久化存储。"
  >
    <form id="prototype-link-form" class="field-stack" @submit.prevent="addLink">
      <Input
        v-model="linkName"
        label="名称"
        maxlength="80"
        placeholder="例如：我的开发文档"
        required
      />
      <Input
        v-model="linkUrl"
        label="网址"
        type="url"
        maxlength="2048"
        placeholder="https://…"
        required
      />
      <p v-if="formError" class="s-error" role="alert">{{ formError }}</p>
    </form>
    <template #footer>
      <Button @click="addOpen = false">取消</Button>
      <Button variant="primary" type="submit" form="prototype-link-form">添加网址</Button>
    </template>
  </Dialog>
  <Dialog
    v-model="detailOpen"
    :title="detail.title"
    description="现有项目的设计展示，暂未接入项目详情或运行环境。"
  >
    <p class="secondary">{{ detail.description }}</p>
    <div class="s-tags">
      <span v-for="tag in detail.tags" :key="tag">{{ tag }}</span>
    </div>
    <p class="muted paragraph-gap">完整项目入口、部署条件与仓库信息在现有 Toolbox Web 中维护。</p>
    <template #footer><Button @click="detailOpen = false">关闭</Button></template>
  </Dialog>
</template>
