<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { Play, Pause, RotateCcw, Code2, StepForward } from '@lucide/vue'
import {
  Button,
  Tabs,
  WorkbenchLayout,
  ParameterPanel,
  JointSlider,
  StatusIndicator,
  Dialog,
} from '../components'
import ArmScene from '../components/ArmScene.vue'
import { forward2R } from '../lib/kinematics'
const angles = ref([50, 65, 130, -65])
const arm = ref('left'),
  workspace = ref(true),
  running = ref(false),
  source = ref(false)
const left = computed(() => forward2R(angles.value[0]!, angles.value[1]!, 0.32, 0.26, -0.28))
const right = computed(() => forward2R(angles.value[2]!, angles.value[3]!, 0.32, 0.26, 0.28))
const singular = computed(
  () => Math.abs(left.value.determinant) < 0.003 || Math.abs(right.value.determinant) < 0.003,
)
const frame = ref(0)
let interval: ReturnType<typeof setInterval> | undefined
function step() {
  frame.value = (frame.value + 1) % 240
  const t = (frame.value / 240) * Math.PI * 2
  angles.value = [
    50 + 25 * Math.sin(t),
    65 + 20 * Math.sin(t + 0.5),
    130 - 25 * Math.sin(t),
    -65 - 20 * Math.sin(t + 0.5),
  ].map((n) => Math.round(n))
}
function stop() {
  running.value = false
  clearInterval(interval)
  interval = undefined
}
function toggle() {
  if (running.value) stop()
  else {
    running.value = true
    interval = setInterval(step, 50)
  }
}
function reset() {
  stop()
  frame.value = 0
  angles.value = [50, 65, 130, -65]
}
onBeforeUnmount(stop)
const code = `// Planar 2R forward kinematics\n// q: degrees, length: meters\nconst a = q1 * Math.PI / 180\nconst b = (q1 + q2) * Math.PI / 180\nconst x = baseX + L1 * Math.cos(a)\n               + L2 * Math.cos(b)\nconst y = L1 * Math.sin(a)\n        + L2 * Math.sin(b)\nconst detJ = L1 * L2 * Math.sin(q2 * Math.PI / 180)`
</script>
<template>
  <div class="prototype-label">
    <span class="eyebrow">APPLICATION PREVIEW / 02</span>
    <StatusIndicator status="info" label="独立设计原型 · 本地数学演示" />
  </div>
  <WorkbenchLayout
    heading="h1"
    title="Dual Arm Kinematics"
    description="双臂运动学实验 · 在参数与空间之间建立直觉。"
  >
    <template #actions>
      <Button size="sm" @click="source = true">
        <Code2 :size="15" />
        计算说明
      </Button>
    </template>
    <div class="stage-toolbar">
      <span class="mono">SCENE / 01</span>
      <StatusIndicator
        :status="running ? 'ready' : 'idle'"
        :label="running ? '演示播放中' : '手动调节'"
      />
    </div>
    <ArmScene :angles="angles" :workspace="workspace" />
    <div class="stage-options">
      <label class="checkbox-label">
        <input v-model="workspace" type="checkbox" />
        显示理论工作空间
      </label>
      <span class="mono">XY / Z-UP</span>
    </div>
    <div class="playback-bar">
      <div class="button-row">
        <Button size="sm" :variant="running ? 'secondary' : 'primary'" @click="toggle">
          <Pause v-if="running" :size="14" />
          <Play v-else :size="14" />
          {{ running ? '暂停演示' : '播放演示' }}
        </Button>
        <button class="s-icon-button" aria-label="单步演示" :disabled="running" @click="step">
          <StepForward :size="16" />
        </button>
        <button class="s-icon-button" aria-label="重置双臂姿态" @click="reset">
          <RotateCcw :size="16" />
        </button>
      </div>
      <span class="mono muted">{{ (frame * 0.05).toFixed(2) }} s</span>
    </div>
    <template #controls>
      <ParameterPanel title="关节参数">
        <template #action><span class="mono muted small-text">2 × 2R</span></template>
        <Tabs
          v-model="arm"
          label="选择机械臂"
          :items="[
            { value: 'left', label: '左臂 / L' },
            { value: 'right', label: '右臂 / R' },
          ]"
        >
          <JointSlider
            v-model="angles[arm === 'left' ? 0 : 2]!"
            label="J1 / 肩关节"
            :disabled="running"
          />
          <JointSlider
            v-model="angles[arm === 'left' ? 1 : 3]!"
            label="J2 / 肘关节"
            :disabled="running"
          />
        </Tabs>
        <div class="spec-list">
          <div>
            <span>连杆长度 L1</span>
            <code>0.320 m</code>
          </div>
          <div>
            <span>连杆长度 L2</span>
            <code>0.260 m</code>
          </div>
          <div>
            <span>基座间距</span>
            <code>0.560 m</code>
          </div>
        </div>
        <p class="muted small-text">
          {{ running ? '暂停播放后可手动调整关节。' : '拖动滑块或使用 ← → 调整角度。' }}
        </p>
        <template #footer>
          <StatusIndicator
            :status="singular ? 'warning' : 'ready'"
            :label="singular ? '接近奇异位形' : '关节状态正常'"
          />
        </template>
      </ParameterPanel>
    </template>
    <template #footer>
      <span>二维平面 2R · 零厚度连杆 · 无碰撞与动力学</span>
      <span class="mono">FK / DEGREES → METERS</span>
    </template>
  </WorkbenchLayout>
  <div class="readout-grid section-gap">
    <section v-for="(data, i) in [left, right]" :key="i" class="panel padded">
      <span class="eyebrow">{{ i === 0 ? 'LEFT ARM' : 'RIGHT ARM' }} / END EFFECTOR</span>
      <div class="position-readout">
        <div>
          <span>X</span>
          <output :data-testid="`${i === 0 ? 'left' : 'right'}-x`" aria-live="off">
            {{ data.tip.x.toFixed(4) }}
            <small>m</small>
          </output>
        </div>
        <div>
          <span>Y</span>
          <output aria-live="off">
            {{ data.tip.y.toFixed(4) }}
            <small>m</small>
          </output>
        </div>
      </div>
      <div class="readout-foot">
        <span>Jacobian determinant</span>
        <code>{{ data.determinant.toFixed(5) }} m²</code>
      </div>
    </section>
  </div>
  <section class="panel padded section-gap">
    <div class="eyebrow">DESIGN VALIDATION</div>
    <h2 class="block-heading">让界面服务于实验</h2>
    <p class="secondary">
      深色画布承载坐标与运动；右侧面板组织参数；固定宽度数值便于对照。原型计算采用与现有实验室相同的角度约定，播放仅为姿态演示，不表示控制器仿真。
    </p>
    <p class="muted paragraph-gap">
      现有 Robotics Lab 的
      Three.js、正逆运动学、轨迹控制、规划与视觉伺服实现均保持原样。这里验证布局与交互，尚未接入完整实验内核。
    </p>
  </section>
  <Dialog
    v-model="source"
    title="平面 2R 计算"
    description="界面读数由当前滑块值直接计算。内部演示使用角度，位置单位为米。"
  >
    <pre class="code-block">{{ code }}</pre>
    <template #footer><Button @click="source = false">关闭</Button></template>
  </Dialog>
</template>
