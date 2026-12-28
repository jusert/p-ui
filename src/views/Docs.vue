<script setup lang="ts">
import { ArrowRight, Check, FileCode2, Palette, Accessibility, GitBranch } from '@lucide/vue'
import { Button } from '../components'
defineEmits<{ navigate: [id: string] }>()
const example =
  `<script setup lang="ts">\nimport { ref } from 'vue'\nimport { Button, JointSlider, ParameterPanel }\n  from 'summit-design-system'\nconst angle = ref(45)\n</scr` +
  `ipt>\n\n<template>\n  <ParameterPanel title="关节控制">\n    <JointSlider v-model="angle" label="Joint 01" />\n    <Button @click="angle = 0">归零</Button>\n  </ParameterPanel>\n</template>`
const cssExample = `<link rel="stylesheet" href="summit/theme/tokens.css">\n<link rel="stylesheet" href="summit/theme/fonts.css">\n<link rel="stylesheet" href="summit/theme/primitives.css">\n\n<section data-summit-theme="forest">\n  <button class="s-button s-button--primary">保存</button>\n</section>`
</script>
<template>
  <div class="page-heading">
    <div class="eyebrow">DOCUMENTATION / GETTING STARTED</div>
    <h1>把探索，变成构建。</h1>
    <p>从语义变量开始，逐步建立属于自己的组件与界面。</p>
  </div>
  <div class="docs-grid">
    <section class="panel padded">
      <FileCode2 :size="22" class="muted" />
      <h2 class="block-heading">Vue 组件接入</h2>
      <p class="secondary">
        导入主题样式和组件适配器。组件使用显式状态与事件，不自动读取业务数据。
      </p>
      <pre class="code-block paragraph-gap">{{ example }}</pre>
      <Button variant="ghost" @click="$emit('navigate', 'components')">
        查看组件状态
        <ArrowRight :size="15" />
      </Button>
    </section>
    <section class="panel padded">
      <Palette :size="22" class="muted" />
      <h2 class="block-heading">跨框架 CSS 接入</h2>
      <p class="secondary">
        原生 JS、React 或其他框架都能使用主题变量与样式类。行为逻辑由应用实现。
      </p>
      <pre class="code-block paragraph-gap">{{ cssExample }}</pre>
      <p class="muted paragraph-gap">
        在 Toolbox Web 中只需引入 CSS 与语义类，不需要引入 Vue。完整类型、插槽、事件与示例见仓库
        docs/COMPONENTS.md。
      </p>
    </section>
  </div>
  <div class="two-columns section-gap">
    <section class="panel padded">
      <Accessibility :size="22" class="muted" />
      <h2 class="block-heading">可访问性约定</h2>
      <ul class="check-list">
        <li>
          <Check :size="15" />
          所有输入都有可见标签，错误说明关联字段。
        </li>
        <li>
          <Check :size="15" />
          Tab 显示焦点，Tabs 支持方向键与 Home / End。
        </li>
        <li>
          <Check :size="15" />
          Dialog 支持 Esc、焦点约束与焦点返回。
        </li>
        <li>
          <Check :size="15" />
          状态同时提供文字，尊重减少动态效果设置。
        </li>
        <li>
          <Check :size="15" />
          普通文字对比度 ≥ 4.5:1，控件边界 ≥ 3:1。
        </li>
      </ul>
    </section>
    <section class="panel padded">
      <GitBranch :size="22" class="muted" />
      <h2 class="block-heading">渐进迁移路径</h2>
      <ol class="number-list">
        <li>先确认 Summit Playground 的视觉与交互。</li>
        <li>Toolbox Web 引入主题变量，逐步映射原有样式。</li>
        <li>Robotics Lab 复用 Vue 组件，保留实验数学内核。</li>
        <li>分别完成键盘、移动端与业务回归，再审核发布。</li>
      </ol>
      <p class="muted paragraph-gap">
        当前原型与两个现有站点保持独立。没有部署配置、生产数据连接或自动发布行为。
      </p>
    </section>
  </div>
  <section class="panel padded section-gap">
    <h2>项目文档索引</h2>
    <div class="table-scroll paragraph-gap">
      <table class="s-table">
        <thead>
          <tr>
            <th>文件</th>
            <th>内容</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>DESIGN.md</code></td>
            <td>品牌理念、色彩、字体、尺度与交互规范</td>
          </tr>
          <tr>
            <td><code>AGENTS.md</code></td>
            <td>后续维护边界与验证约定</td>
          </tr>
          <tr>
            <td><code>docs/COMPONENTS.md</code></td>
            <td>组件属性、事件、插槽、键盘行为与示例</td>
          </tr>
          <tr>
            <td><code>docs/MIGRATION.md</code></td>
            <td>现有项目只读考察与分阶段迁移方案</td>
          </tr>
          <tr>
            <td><code>public/licenses/FONT-NOTICES.md</code></td>
            <td>字体授权来源、本地预览与打包边界</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
