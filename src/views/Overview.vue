<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Braces,
  LayoutTemplate,
  RotateCcw,
  Plus,
  Check,
  MoveUpRight,
  Compass,
  GitBranch,
  Wrench,
} from '@lucide/vue'
import { Button, Input, Select, JointSlider, ParameterPanel, StatusIndicator } from '../components'
import TerrainArt from '../components/TerrainArt.vue'
defineEmits<{ navigate: [id: string] }>()
const angle = ref(45)
const mode = ref('position')
const name = ref('summit-workspace')
const selected = ref(true)
const colors = [
  { name: 'Forest', hex: '#07180F', token: 'Background' },
  { name: 'Canopy', hex: '#102B1D', token: 'Surface' },
  { name: 'Trail', hex: '#244B35', token: 'Border' },
  { name: 'Fern', hex: '#19C76B', token: 'Accent' },
  { name: 'Mist', hex: '#BCE6CB', token: 'Secondary' },
  { name: 'Snow', hex: '#F1FAF4', token: 'Foreground' },
]
</script>
<template>
  <div class="page-topline">
    <span class="eyebrow">A FOUNDATION FOR WHAT'S NEXT</span>
    <span class="edition mono">DESIGN SYSTEM / 001</span>
  </div>
  <section class="overview-hero">
    <div class="hero-copy">
      <div class="hero-kicker">
        <span />
        NATURE INSPIRED. ENGINEERED TO BUILD.
      </div>
      <h1>
        Keep exploring.
        <br />
        <span>向更高处，构建。</span>
      </h1>
      <p>
        一套源于自然、服务于创造的个人设计系统。
        <br class="desktop-break" />
        以清晰的秩序，连接每一次探索与实践。
      </p>
      <div class="hero-actions">
        <Button variant="primary" @click="$emit('navigate', 'components')">
          探索组件
          <ArrowRight :size="16" />
        </Button>
        <Button variant="ghost" @click="$emit('navigate', 'docs')">
          设计指南
          <ArrowUpRight :size="16" />
        </Button>
      </div>
    </div>
    <div class="hero-landscape">
      <TerrainArt />
      <div class="hero-landscape-label">
        <span class="mono">01 / THE ASCENT</span>
        <span>每一步，都有新的可能。</span>
      </div>
    </div>
  </section>
  <div class="overview-stats">
    <div>
      <Layers :size="18" />
      <strong class="mono">07</strong>
      <span>核心色彩</span>
    </div>
    <div>
      <Braces :size="18" />
      <strong class="mono">13</strong>
      <span>可复用组件</span>
    </div>
    <div>
      <LayoutTemplate :size="18" />
      <strong class="mono">02</strong>
      <span>应用布局</span>
    </div>
    <div>
      <Compass :size="18" />
      <strong class="mono">01</strong>
      <span>统一设计语言</span>
    </div>
  </div>

  <section class="overview-section">
    <header class="section-heading">
      <div>
        <span class="section-number mono">01</span>
        <h2>自然的秩序</h2>
        <span class="section-subtitle">FOUNDATIONS</span>
      </div>
      <button class="text-link" @click="$emit('navigate', 'colors')">
        查看设计基础
        <ArrowUpRight :size="15" />
      </button>
    </header>
    <div class="foundation-grid">
      <div class="palette-preview panel">
        <div class="panel-heading">
          <span>Forest palette</span>
          <span class="muted mono">深林 / 晨雾 / 新生</span>
        </div>
        <div class="color-strip">
          <div v-for="color in colors" :key="color.name">
            <div class="color-block" :style="{ background: color.hex }" />
            <div class="color-caption">
              <span>{{ color.name }}</span>
              <small class="mono">{{ color.hex }}</small>
            </div>
          </div>
        </div>
        <div class="panel-foot">
          <span>以森林为底色，让重要的内容自然浮现。</span>
          <span class="mono">6 / 7</span>
        </div>
      </div>
      <div class="type-preview panel">
        <div class="panel-heading">
          <span>Typography</span>
          <span class="muted mono">Aa / 字</span>
        </div>
        <div class="type-pair">
          <span class="type-en">Aa</span>
          <span class="type-zh">攀登</span>
        </div>
        <div class="type-preview-footer">
          <div>
            <strong>JetBrains Mono</strong>
            <small>Bold Italic / 英文标题</small>
          </div>
          <div>
            <strong>钉钉进步体</strong>
            <small>Regular / 中文标题</small>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="overview-section">
    <header class="section-heading">
      <div>
        <span class="section-number mono">02</span>
        <h2>为创造而准备</h2>
        <span class="section-subtitle">COMPONENTS IN ACTION</span>
      </div>
      <button class="text-link" @click="$emit('navigate', 'components')">
        全部组件
        <ArrowUpRight :size="15" />
      </button>
    </header>
    <div class="component-preview-grid">
      <div class="panel live-controls">
        <div class="panel-heading">
          <span>基础交互</span>
          <span class="small-label">LIVE PREVIEW</span>
        </div>
        <div class="live-controls-body">
          <div class="button-row">
            <Button variant="primary" @click="$emit('navigate', 'toolbox')">
              <Plus :size="15" />
              创建项目
            </Button>
            <Button @click="selected = !selected">
              {{ selected ? '已选择' : '选择项目' }}
              <Check v-if="selected" :size="15" />
            </Button>
            <Button disabled>未就绪</Button>
          </div>
          <Input v-model="name" label="工作空间名称" placeholder="为工作空间命名" />
          <Select
            v-model="mode"
            label="控制模式"
            :options="[
              { value: 'position', label: 'Position control · 位置控制' },
              { value: 'velocity', label: 'Velocity control · 速度控制' },
            ]"
          />
        </div>
      </div>
      <ParameterPanel title="关节控制">
        <template #action>
          <button class="s-icon-button" aria-label="重置关节角度" @click="angle = 45">
            <RotateCcw :size="14" />
          </button>
        </template>
        <div class="mini-joint">
          <svg viewBox="0 0 280 100" aria-hidden="true">
            <path d="M25 84h230M140 16v68" stroke="var(--s-border)" stroke-dasharray="3 5" />
            <path d="M105 84h70l-10-10h-50Z" fill="var(--s-border)" />
            <g :transform="`rotate(${-angle},140,74)`">
              <path d="M140 74h67" stroke="var(--s-secondary)" stroke-width="9" />
              <circle
                cx="207"
                cy="74"
                r="7"
                fill="var(--s-bg)"
                stroke="var(--s-accent)"
                stroke-width="3"
              />
            </g>
            <circle
              cx="140"
              cy="74"
              r="9"
              fill="var(--s-surface)"
              stroke="var(--s-control-border)"
              stroke-width="3"
            />
          </svg>
        </div>
        <JointSlider v-model="angle" label="Joint 01 / 基座关节" :min="-90" :max="90" />
        <template #footer>
          <StatusIndicator label="实时响应" />
          <span class="mono">{{ ((angle * Math.PI) / 180).toFixed(3) }} rad</span>
        </template>
      </ParameterPanel>
    </div>
  </section>

  <section class="overview-section">
    <header class="section-heading">
      <div>
        <span class="section-number mono">03</span>
        <h2>同一语言，不同探索</h2>
        <span class="section-subtitle">BUILT WITH SUMMIT</span>
      </div>
      <span class="muted small-text">独立页面原型</span>
    </header>
    <div class="application-grid">
      <button class="application-card" @click="$emit('navigate', 'toolbox')">
        <div class="app-card-icon"><Wrench :size="21" /></div>
        <div>
          <span class="eyebrow">PORTFOLIO LAYOUT</span>
          <h3>Toolbox Web</h3>
          <p>资源、工具与作品。井然有序，随时出发。</p>
        </div>
        <MoveUpRight :size="21" />
        <div class="application-card-bottom">
          <span>搜索 · 收藏 · 项目卡片</span>
          <span class="mono">01</span>
        </div>
      </button>
      <button class="application-card" @click="$emit('navigate', 'robotics')">
        <div class="app-card-icon"><GitBranch :size="21" /></div>
        <div>
          <span class="eyebrow">WORKBENCH LAYOUT</span>
          <h3>Robotics Lab</h3>
          <p>从参数到运动，让抽象原理变得可见。</p>
        </div>
        <MoveUpRight :size="21" />
        <div class="application-card-bottom">
          <span>双臂运动学 · 参数调节 · 可视化</span>
          <span class="mono">02</span>
        </div>
      </button>
    </div>
  </section>
</template>
