<script setup lang="ts">
import { computed, useId } from 'vue'
import { forward2R } from '../lib/kinematics'
const props = withDefaults(
  defineProps<{ angles: number[]; workspace?: boolean; compact?: boolean }>(),
  { workspace: true },
)
const uid = useId()
const left = computed(() => forward2R(props.angles[0]!, props.angles[1]!, 0.32, 0.26, -0.28))
const right = computed(() => forward2R(props.angles[2]!, props.angles[3]!, 0.32, 0.26, 0.28))
const x = (v: number) => 320 + v * 300
const y = (v: number) => 288 - v * 300
</script>
<template>
  <svg
    class="arm-scene"
    :viewBox="compact ? '0 0 640 390' : '0 0 640 510'"
    role="img"
    :aria-labelledby="`${uid}-title ${uid}-desc`"
  >
    <title :id="`${uid}-title`">平面双臂 2R 运动学预览</title>
    <desc :id="`${uid}-desc`">
      左臂末端 {{ left.tip.x.toFixed(3) }}，{{ left.tip.y.toFixed(3) }} 米；右臂末端
      {{ right.tip.x.toFixed(3) }}，{{ right.tip.y.toFixed(3) }} 米。通过参数滑块调整姿态。
    </desc>
    <defs>
      <pattern :id="`${uid}-grid`" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M30 0H0V30" fill="none" stroke="var(--s-border)" stroke-width="0.5" />
      </pattern>
    </defs>
    <rect width="640" :height="compact ? 390 : 510" fill="var(--s-bg)" />
    <rect x="20" y="20" width="600" :height="compact ? 330 : 460" :fill="`url(#${uid}-grid)`" />
    <g v-if="workspace" fill="none" stroke="var(--s-border)" stroke-dasharray="4 5">
      <circle cx="236" cy="288" r="174" />
      <circle cx="404" cy="288" r="174" />
      <circle cx="236" cy="288" r="18" />
      <circle cx="404" cy="288" r="18" />
    </g>
    <path
      :d="compact ? 'M34 288h572M320 30v310' : 'M34 288h572M320 30v450'"
      stroke="var(--s-control-border)"
      stroke-width="0.7"
    />
    <path d="m601 284 6 4-6 4M316 36l4-6 4 6" fill="none" stroke="var(--s-muted)" />
    <g font-family="Consolas,monospace" font-size="10" fill="var(--s-muted)">
      <text x="601" y="308">X</text>
      <text x="331" y="37">Y</text>
      <text x="326" y="304">0</text>
      <text x="25" :y="compact ? 376 : 496">WORLD / XY PLANE</text>
      <text x="520" :y="compact ? 376 : 496">UNIT: m</text>
      <text x="159" y="304">−0.50</text>
      <text x="460" y="304">+0.50</text>
    </g>
    <g v-for="(arm, i) in [left, right]" :key="i">
      <path
        :d="`M${i === 0 ? 236 : 404} 288 L${x(arm.elbow.x)} ${y(arm.elbow.y)} L${x(arm.tip.x)} ${y(arm.tip.y)}`"
        fill="none"
        stroke="var(--s-border)"
        stroke-width="18"
        stroke-linejoin="round"
      />
      <path
        :d="`M${i === 0 ? 236 : 404} 288 L${x(arm.elbow.x)} ${y(arm.elbow.y)} L${x(arm.tip.x)} ${y(arm.tip.y)}`"
        fill="none"
        :stroke="i === 0 ? 'var(--s-secondary)' : 'var(--s-control-border)'"
        stroke-width="9"
        stroke-linejoin="round"
      />
      <path :d="`M${i === 0 ? 220 : 388} 298h32l-4-10h-24Z`" fill="var(--s-control-border)" />
      <circle
        :cx="i === 0 ? 236 : 404"
        cy="288"
        r="9"
        fill="var(--s-bg)"
        stroke="var(--s-secondary)"
        stroke-width="2"
      />
      <circle
        :cx="x(arm.elbow.x)"
        :cy="y(arm.elbow.y)"
        r="8"
        fill="var(--s-bg)"
        :stroke="i === 0 ? 'var(--s-secondary)' : 'var(--s-control-border)'"
        stroke-width="2"
      />
      <circle :cx="x(arm.tip.x)" :cy="y(arm.tip.y)" r="5" fill="var(--s-accent)" />
      <path
        :d="`M${x(arm.tip.x) - 10} ${y(arm.tip.y)}h20M${x(arm.tip.x)} ${y(arm.tip.y) - 10}v20`"
        stroke="var(--s-accent)"
        stroke-width="0.7"
      />
      <text
        :x="i === 0 ? 218 : 386"
        y="326"
        fill="var(--s-muted)"
        font-family="Consolas,monospace"
        font-size="10"
      >
        {{ i === 0 ? 'LEFT' : 'RIGHT' }}
      </text>
    </g>
  </svg>
</template>
