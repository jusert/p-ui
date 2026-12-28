<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Monitor, Tablet, Smartphone } from '@lucide/vue'
import {
  Tabs,
  Button,
  PortfolioLayout,
  WorkbenchLayout,
  ParameterPanel,
  JointSlider,
  StatusIndicator,
} from '../components'
import ArmScene from '../components/ArmScene.vue'
defineEmits<{ navigate: [id: string] }>()
const layout = ref('portfolio'),
  width = ref('desktop'),
  joint = ref(50)
const frameStyle = computed(() => ({
  maxWidth: width.value === 'mobile' ? '375px' : width.value === 'tablet' ? '768px' : '100%',
}))
</script>
<template>
  <div class="page-heading">
    <div class="eyebrow">LAYOUTS / SPATIAL SYSTEM</div>
    <h1>为不同的专注，留出空间。</h1>
    <p>作品需要叙事，实验需要效率。共用基础秩序，尊重各自的工作方式。</p>
  </div>
  <div class="two-columns">
    <section class="panel layout-intro">
      <span class="eyebrow">01 / EXPLORE</span>
      <h2>PortfolioLayout</h2>
      <p>开放的内容流、清晰的分类与适度留白。适合资源导航、个人作品与项目介绍。</p>
      <div class="layout-diagram">
        <div class="diagram-top" />
        <div class="diagram-heading" />
        <div class="diagram-cards">
          <i />
          <i />
          <i />
        </div>
        <div class="diagram-footer" />
      </div>
      <Button variant="ghost" @click="$emit('navigate', 'toolbox')">
        查看 Toolbox 原型
        <ArrowRight :size="15" />
      </Button>
    </section>
    <section class="panel layout-intro">
      <span class="eyebrow">02 / FOCUS</span>
      <h2>WorkbenchLayout</h2>
      <p>画布与参数并列，固定单位与数值格式。适合机器人实验、工程工具和数据调试。</p>
      <div class="layout-diagram">
        <div class="diagram-top" />
        <div class="diagram-workbench">
          <i />
          <i />
        </div>
        <div class="diagram-footer" />
      </div>
      <Button variant="ghost" @click="$emit('navigate', 'robotics')">
        查看 Robotics 原型
        <ArrowRight :size="15" />
      </Button>
    </section>
  </div>
  <section class="section-gap">
    <div class="section-heading">
      <h2>响应式布局预览</h2>
      <div class="viewport-buttons" role="group" aria-label="预览视口">
        <button
          class="s-icon-button"
          :aria-pressed="width === 'desktop'"
          aria-label="桌面预览"
          @click="width = 'desktop'"
        >
          <Monitor :size="17" />
        </button>
        <button
          class="s-icon-button"
          :aria-pressed="width === 'tablet'"
          aria-label="平板预览"
          @click="width = 'tablet'"
        >
          <Tablet :size="17" />
        </button>
        <button
          class="s-icon-button"
          :aria-pressed="width === 'mobile'"
          aria-label="手机预览"
          @click="width = 'mobile'"
        >
          <Smartphone :size="17" />
        </button>
      </div>
    </div>
    <Tabs
      v-model="layout"
      label="布局预览"
      :items="[
        { value: 'portfolio', label: 'PortfolioLayout' },
        { value: 'workbench', label: 'WorkbenchLayout' },
      ]"
    >
      <div class="layout-preview-frame" :style="frameStyle">
        <div class="layout-preview-inner">
          <PortfolioLayout
            v-if="layout === 'portfolio'"
            title="Selected work."
            description="用探索连接灵感与实践。"
            eyebrow="PORTFOLIO"
          >
            <div class="preview-cards">
              <article
                v-for="(title, index) in ['miniDive', 'RAGSYS', 'PromptMS']"
                :key="title"
                class="panel padded"
              >
                <span class="eyebrow">PROJECT / 0{{ index + 1 }}</span>
                <h3 class="block-heading">{{ title }}</h3>
                <p class="muted">一个正在持续构建的项目。</p>
              </article>
            </div>
            <template #footer>
              <span>Portfolio / Summit</span>
              <span>Explore. Learn. Build.</span>
            </template>
          </PortfolioLayout>
          <WorkbenchLayout v-else title="双臂运动学" description="可交互的自适应布局示例。">
            <ArmScene :angles="[joint, 65, 130, -65]" />
            <template #controls>
              <ParameterPanel title="控制面板">
                <JointSlider v-model="joint" label="J1 / 左肩关节" />
                <StatusIndicator label="参数就绪" />
              </ParameterPanel>
            </template>
          </WorkbenchLayout>
        </div>
      </div>
    </Tabs>
  </section>
  <section class="panel padded section-gap">
    <h2>断点与空间规则</h2>
    <div class="table-scroll paragraph-gap">
      <table class="s-table">
        <thead>
          <tr>
            <th>范围</th>
            <th>导航</th>
            <th>作品流</th>
            <th>工作台</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono">≤ 600 px</td>
            <td>抽屉菜单</td>
            <td>单列</td>
            <td>画布与参数堆叠</td>
          </tr>
          <tr>
            <td class="mono">601–960 px</td>
            <td>抽屉菜单</td>
            <td>双列</td>
            <td>按可用空间堆叠</td>
          </tr>
          <tr>
            <td class="mono">&gt; 960 px</td>
            <td>固定侧栏</td>
            <td>两至三列</td>
            <td>主画布 + 参数面板</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="muted paragraph-gap">
      预览框使用容器查询响应可用宽度；全站同时使用视口断点。单列界面不隐藏功能，不依赖悬停才能操作。
    </p>
  </section>
</template>
