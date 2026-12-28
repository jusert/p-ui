<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Download, ArrowUpRight } from '@lucide/vue'
import { BrandMark, Button, StatusIndicator, Input, Slider } from '../components'
import TerrainArt from '../components/TerrainArt.vue'
import { copyText, downloadText } from '../lib/clipboard'
import tokens from '../theme/tokens.css?raw'
defineProps<{ page: string }>()
const emit = defineEmits<{ notify: [message: string] }>()
const baseUrl = import.meta.env.BASE_URL
const isDev = import.meta.env.DEV
const specimen = ref('探索未知，持续向上。')
const fontSize = ref(40)
const colors = [
  {
    name: 'Forest / 深林',
    hex: '#07180F',
    token: '--s-bg',
    usage: '全局背景。建立安静、沉稳的画布。',
  },
  {
    name: 'Canopy / 林冠',
    hex: '#102B1D',
    token: '--s-surface',
    usage: '面板与卡片。用明度区分空间层级。',
  },
  {
    name: 'Trail / 山径',
    hex: '#244B35',
    token: '--s-border',
    usage: '结构分隔与容器边框。避免大面积使用。',
  },
  {
    name: 'Fern / 新生',
    hex: '#19C76B',
    token: '--s-accent',
    usage: '主操作、聚焦、选中与必要的视觉强调。',
  },
  {
    name: 'Mist / 晨雾',
    hex: '#BCE6CB',
    token: '--s-secondary',
    usage: '次级文字与图形，柔和且清晰。',
  },
  {
    name: 'Snow / 山雪',
    hex: '#F1FAF4',
    token: '--s-text',
    usage: '主要文字与标题，保持充足对比度。',
  },
  { name: 'Moss / 苔藓', hex: '#89A598', token: '--s-muted', usage: '说明、辅助文字与元信息。' },
]
async function copy(value: string) {
  emit('notify', (await copyText(value)) ? `已复制 ${value}` : '剪贴板不可用，请手动复制')
}
function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const rgb = hex
      .slice(1)
      .match(/../g)!
      .map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return rgb[0]! * 0.2126 + rgb[1]! * 0.7152 + rgb[2]! * 0.0722
  }
  const x = luminance(a),
    y = luminance(b)
  return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2)
}
</script>
<template>
  <template v-if="page === 'brand'">
    <div class="page-heading">
      <div class="eyebrow">IDENTITY / 01</div>
      <h1>向上，自有方向。</h1>
      <p>以山峰为形，以路径为意。Summit 的原创视觉标识。</p>
    </div>
    <div class="brand-display panel">
      <div class="brand-lockup">
        <BrandMark :size="100" />
        <span>summit</span>
      </div>
      <span class="eyebrow">EXPLORE. LEARN. BUILD.</span>
      <TerrainArt compact />
    </div>
    <div class="two-columns section-gap">
      <section class="panel padded">
        <span class="eyebrow">THE CONCEPT</span>
        <h2 class="block-heading">山脊 × 路径 × 汇合</h2>
        <p class="secondary">
          不对称的双峰表达探索中的未知。主峰的负空间形成向上折返的路径，次峰与主峰汇合，连接持续学习与工程实践。
        </p>
        <p class="muted paragraph-gap">
          标识由原创几何路径组成。参考图仅用于提取森林色彩、空间层次和攀登意象。
        </p>
        <div class="button-row paragraph-gap">
          <a class="s-button s-button--primary" :href="`${baseUrl}brand/summit-logo.svg`" download>
            <Download :size="15" />
            下载 Logo
          </a>
          <a class="s-button" :href="`${baseUrl}brand/summit-mark.svg`" download>下载标识</a>
          <a class="s-button" :href="`${baseUrl}brand/favicon.svg`" download>Favicon</a>
        </div>
      </section>
      <section class="panel padded">
        <span class="eyebrow">CLEAR SPACE & SCALE</span>
        <div class="brand-scales">
          <BrandMark :size="24" />
          <BrandMark :size="40" />
          <BrandMark :size="64" />
          <BrandMark :size="96" />
        </div>
        <div class="spec-list">
          <div>
            <span>最小尺寸</span>
            <code>24 × 24 px</code>
          </div>
          <div>
            <span>安全留白</span>
            <code>≥ 1/4 标识宽度</code>
          </div>
          <div>
            <span>允许用法</span>
            <span>原色 / 单色 / 反白</span>
          </div>
          <div>
            <span>避免用法</span>
            <span>拉伸、旋转、加光晕</span>
          </div>
        </div>
      </section>
    </div>
    <div class="brand-variants section-gap">
      <div class="panel">
        <BrandMark :size="64" />
        <span>Forest</span>
      </div>
      <div class="brand-light">
        <BrandMark :size="64" mono />
        <span>Light / 单色</span>
      </div>
      <div class="panel">
        <BrandMark :size="64" mono />
        <span>Mono / 反白</span>
      </div>
    </div>
  </template>
  <template v-else-if="page === 'colors'">
    <div class="page-heading heading-with-action">
      <div>
        <div class="eyebrow">FOUNDATIONS / 02</div>
        <h1>森林里的明度秩序</h1>
        <p>七个核心色彩，构成一套安静、清晰且有方向的视觉语言。</p>
      </div>
      <Button @click="downloadText('summit-tokens.css', tokens, 'text/css')">
        <Download :size="15" />
        导出 Tokens
      </Button>
    </div>
    <div class="palette-grid">
      <article v-for="color in colors" :key="color.token" class="panel swatch-card">
        <div class="swatch-large" :style="{ background: color.hex }" />
        <div class="padded">
          <div class="swatch-name">
            <h2>{{ color.name }}</h2>
            <button
              class="s-icon-button"
              :aria-label="`复制 ${color.hex}`"
              @click="copy(color.hex)"
            >
              <Copy :size="15" />
            </button>
          </div>
          <div class="swatch-values mono">
            <span>{{ color.hex }}</span>
            <span>{{ color.token }}</span>
          </div>
          <p class="muted">{{ color.usage }}</p>
        </div>
      </article>
    </div>
    <section class="panel padded section-gap">
      <header class="section-heading compact">
        <h2>可读性与对比度</h2>
        <StatusIndicator label="WCAG AA · 常规文字 ≥ 4.5:1" />
      </header>
      <div class="table-scroll">
        <table class="s-table">
          <thead>
            <tr>
              <th>前景</th>
              <th>背景</th>
              <th>示例</th>
              <th>对比度</th>
              <th>结果</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="color in colors.filter((c) =>
                ['--s-text', '--s-secondary', '--s-muted'].includes(c.token),
              )"
              :key="color.token"
            >
              <td>
                <code>{{ color.token }}</code>
              </td>
              <td><code>--s-surface</code></td>
              <td :style="{ color: color.hex, background: '#102B1D' }">探索未知 Build the next.</td>
              <td class="mono">{{ contrast(color.hex, '#102B1D') }} : 1</td>
              <td>AA 通过</td>
            </tr>
            <tr>
              <td><code>--s-on-accent</code></td>
              <td><code>--s-accent</code></td>
              <td style="color: #07180f; background: #19c76b">创建项目</td>
              <td class="mono">{{ contrast('#07180F', '#19C76B') }} : 1</td>
              <td>AA 通过</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="muted paragraph-gap">
        亮绿按钮搭配深色文字。结构边框与交互边界分别使用 --s-border 和
        --s-control-border；状态始终同时提供文字说明。
      </p>
    </section>
  </template>
  <template v-else>
    <div class="page-heading">
      <div class="eyebrow">FOUNDATIONS / 03</div>
      <h1>让表达清晰有力</h1>
      <p>标题保持个性，正文专注阅读，参数准确对齐。</p>
    </div>
    <section class="panel typography-specimen">
      <div class="specimen-top">
        <span class="eyebrow">DISPLAY / ENGLISH</span>
        <span class="muted mono">700 ITALIC</span>
      </div>
      <div class="big-english">Keep exploring.</div>
      <div class="specimen-caption">
        <strong>JetBrains Mono Bold Italic</strong>
        <span>英文品牌与标题 / OFL-1.1</span>
      </div>
    </section>
    <section class="panel typography-specimen section-gap">
      <div class="specimen-top">
        <span class="eyebrow">DISPLAY / 中文</span>
        <span class="muted mono">400 REGULAR</span>
      </div>
      <div class="big-chinese">探索未知，持续向上。</div>
      <div class="specimen-caption">
        <strong>钉钉进步体 DingTalk JinBuTi</strong>
        <span>{{ isDev ? '本地私有字体预览' : '本机已安装字体 / 系统回退' }}</span>
      </div>
    </section>
    <div class="two-columns section-gap">
      <section class="panel padded">
        <span class="eyebrow">BODY / SANS SERIF</span>
        <h2 class="block-heading">为长时间阅读而设计</h2>
        <p class="secondary body-specimen">
          自然给我们空间，工程赋予它秩序。设计的目的，是让人能够专注于正在做的事情。减少不必要的装饰，保留有意义的信息。
        </p>
        <p class="muted paragraph-gap">
          正文采用系统无衬线字体，不伪造斜体。行高 1.7，界面正文 14px，阅读正文 16px。
        </p>
      </section>
      <section class="panel padded">
        <span class="eyebrow">DATA / MONOSPACE</span>
        <h2 class="block-heading">准确，是另一种美感</h2>
        <pre class="data-specimen">
joint_01    +45.000°
position.x    0.425 m
velocity      0.150 m/s
status        READY</pre>
        <p class="muted paragraph-gap">
          代码、数值与参数使用常规等宽字体。Consolas / SF Mono / Liberation Mono。
        </p>
      </section>
    </div>
    <section class="panel padded section-gap">
      <h2>试写一行</h2>
      <div class="specimen-controls">
        <Input v-model="specimen" label="中文标题预览" maxlength="80" />
        <Slider v-model="fontSize" label="字号" :min="24" :max="64" unit="px" />
      </div>
      <div class="custom-specimen" :style="{ fontSize: `${fontSize}px` }">
        {{ specimen || '探索未知，持续向上。' }}
      </div>
    </section>
    <div class="font-license-note section-gap">
      <StatusIndicator status="warning" label="字体资源说明" />
      <p>
        JetBrains Mono 随站点附带 OFL
        许可证。钉钉进步体仅在本机开发预览时读取；构建产物不包含该字体文件，网页嵌入与再分发条件仍待取得明确授权。详见
        <a :href="`${baseUrl}licenses/FONT-NOTICES.md`" target="_blank" rel="noopener noreferrer">
          字体核查记录
          <ArrowUpRight :size="12" />
        </a>
        。
      </p>
    </div>
  </template>
  <section v-if="page === 'typography'" class="panel padded section-gap">
    <h2>字号与层级</h2>
    <div class="table-scroll paragraph-gap">
      <table class="s-table">
        <thead>
          <tr>
            <th>用途</th>
            <th>Token</th>
            <th>字号</th>
            <th>示例</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in [
              { name: '页面标题', token: '--s-text-2xl', size: '32px' },
              { name: '章节标题', token: '--s-text-xl', size: '24px' },
              { name: '卡片标题', token: '--s-text-lg', size: '20px' },
              { name: '阅读正文', token: '--s-text-md', size: '16px' },
              { name: '界面正文', token: '--s-text-base', size: '14px' },
              { name: '辅助说明', token: '--s-text-xs', size: '12px' },
            ]"
            :key="item.token"
          >
            <td>{{ item.name }}</td>
            <td>
              <code>{{ item.token }}</code>
            </td>
            <td class="mono">{{ item.size }}</td>
            <td :style="{ fontSize: `var(${item.token})` }">持续探索 Build.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  <section v-if="page === 'colors'" class="two-columns section-gap">
    <div class="panel padded">
      <span class="eyebrow">SPACING / 4 PX BASE</span>
      <h2 class="block-heading">空间刻度</h2>
      <div class="spacing-scale">
        <div v-for="value in [4, 8, 12, 16, 24, 32, 48, 64]" :key="value">
          <span :style="{ width: `${value}px` }" />
          <code>{{ value }}</code>
        </div>
      </div>
    </div>
    <div class="panel padded">
      <span class="eyebrow">SHAPE / MINIMAL GEOMETRY</span>
      <h2 class="block-heading">边界与圆角</h2>
      <div class="radius-scale">
        <div
          v-for="item in [
            { name: 'Control', radius: '3px' },
            { name: 'Panel', radius: '6px' },
            { name: 'Dialog', radius: '8px' },
          ]"
          :key="item.name"
        >
          <span :style="{ borderRadius: item.radius }" />
          <code>{{ item.radius }}</code>
          <small>{{ item.name }}</small>
        </div>
      </div>
    </div>
  </section>
</template>
