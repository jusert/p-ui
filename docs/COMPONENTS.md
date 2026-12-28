# Summit 组件使用文档

## Installation

Install a fixed version of summit-design-system; do not copy component sources.

```ts
import 'summit-design-system/theme/summit.css'
import 'summit-design-system/fonts.css'
import 'summit-design-system/styles.css'
import { Button, Input, Select, Slider, NumberControl, Tabs, Dialog } from 'summit-design-system'
```

Vue 3.5 is an optional peer provided by the Vue application. ESM, CJS and declarations are exported by the package. Native sites use copySummitAssets from summit-design-system/tools and plain CSS. Optional light and shell styles are exported as /theme/light.css and /shell.css. No sibling source import, npm link or source copying in consuming projects.

## Button

| 属性     | 类型                                   | 默认值    |
| -------- | -------------------------------------- | --------- |
| variant  | `primary / secondary / ghost / danger` | secondary |
| size     | `sm / md`                              | md        |
| loading  | boolean                                | false     |
| disabled | boolean                                | false     |
| type     | `button / submit / reset`              | button    |

默认插槽为按钮内容；原生属性及事件透传至 button。loading 同时设置 disabled 与 aria-busy，防止重复提交。图标不取代可见的操作名称。

```vue
<Button variant="primary" :loading="saving" @click="save">保存更改</Button>
<Button type="submit" form="workspace-form">创建</Button>
```

## Input

`v-model` 为 string，默认空字符串。必填属性 `label` 生成可见标签和唯一 id。`type` 默认 text；支持 `placeholder`、`disabled`、`hint`、`error`。error 存在时覆盖 hint，并设置 aria-invalid / aria-describedby。

`required`、`maxlength`、`readonly`、`autocomplete` 等属性与原生事件透传至 input；`prefix` 插槽可放图标，预留输入左侧空间。应用负责校验与业务提交，组件不自行存储。

```vue
<Input v-model="name" label="项目名称" maxlength="80" required :error="nameError" />
<Input v-model="query" label="搜索资源" type="search">
  <template #prefix><Search :size="16" /></template>
</Input>
```

## Select

`v-model` 为 string，必填 `label`、`options`，选项结构为 `{ value: string, label: string, disabled?: boolean }`。支持 `disabled`、`hint`，其他原生属性透传 select。

使用原生 select，支持系统键盘、首字母定位与移动端选择界面。传入模型值应匹配可用选项。

```vue
<Select
  v-model="mode"
  label="控制模式"
  :options="[
    { value: 'position', label: '位置控制' },
    { value: 'velocity', label: '速度控制' },
  ]"
/>
```

## Slider / JointSlider

Slider：`v-model` 为 number，`label` 必填，`min=0`、`max=100`、`step=1`、`unit=''`、`showLimits=true`、`disabled=false`。使用原生 range，支持方向键、PageUp / PageDown、Home / End；在浏览器支持范围内由原生控件处理。

调用者保证 `max > min`、`step > 0`、模型值有限且在范围内。output 与 input id 关联，aria-valuetext 携带单位；小数步长显示一位小数，适用于当前示例的 0.5 / 0.1 步进。

JointSlider 是 Slider 的角度适配器：`min=-180`、`max=180`、单位固定 °、步进 1，接收 label / disabled。模型值是角度，调用者负责与内核弧度转换。

```vue
<Slider v-model="gain" label="控制增益" :min="0" :max="200" :step="0.5" />
<JointSlider v-model="angle" label="J1 / 肩关节" />
```

## Tabs

必填 `v-model: string`、`label: string`、`items: { value, label, disabled? }[]`。至少一个可用项，model 必须指向可用项。

默认插槽收到 `{ active }`。组件提供一个共享 tabpanel，按当前 tab 设置 aria-labelledby；插槽根据 active 条件渲染内容。

- Tab 进入当前选中标签，再进入面板及面板内控件。
- ← / → 循环可用标签，自动激活；Home / End 首尾定位。
- 禁用项不可选并从方向键序列中跳过。

```vue
<Tabs v-model="active" label="参数类型" :items="tabs">
  <template #default="{ active }">
    <PositionControls v-if="active === 'position'" />
    <VelocityControls v-else />
  </template>
</Tabs>
```

## Dialog

`v-model: boolean` 默认 false，`title` 必填，`description` 可选。默认插槽是正文，`footer` 是操作区。

使用 Teleport 到 body 的原生 dialog 和 showModal。浏览器管理模态背景、焦点范围与首个可聚焦元素；Esc、关闭按钮、模态外点击均可关闭。关闭后恢复打开前的焦点。建议在插槽中使用表单原生校验或明确校验错误，业务成功后由应用设 open=false。

```vue
<Dialog v-model="open" title="新建工作空间" description="仅用于本地示例。">
  <Input v-model="name" label="名称" :error="error" />
  <template #footer>
    <Button @click="open = false">取消</Button>
    <Button variant="primary" @click="validateAndSave">保存</Button>
  </template>
</Dialog>
```

## Sidebar / Header

Sidebar 属性：`groups: { label, items: { id, label, icon, caption? }[] }[]`、`current: string`、`open?: boolean`。事件：`navigate(id)`、`close()`。使用 hash 链接语义与 aria-current；图标类型为 Vue Component。

Header 属性：`title: string`，事件 `menu()`，默认插槽为右侧操作。Playground 中的 App 负责路由、浏览器历史、移动抽屉的主体 inert、Tab 循环、Esc 和焦点返回；Sidebar 本身不接管路由或存储。移植时需同步适配这些宿主行为。外壳样式当前位于 src/theme/shell.css 的 sidebar / header 规则，移植时复制对应规则或映射到既有布局。

## StatusIndicator

属性 `label: string` 必填，`status: ready / idle / warning / error / info` 默认 ready。圆点和文字共同描述状态。不隐式添加 aria-live，避免参数更新时逐帧播报；异步重要结果由业务层选择性放入 role=status 区域。

## ParameterPanel

属性 `title: string` 必填、`description?: string`。默认插槽为参数，`action` 为标题右侧操作，`footer` 为底部读数或状态。

```vue
<ParameterPanel title="关节参数">
  <template #action><Button size="sm" @click="reset">重置</Button></template>
  <JointSlider v-model="angle" label="J1" />
  <template #footer><StatusIndicator label="就绪" /></template>
</ParameterPanel>
```

## ProjectCard

属性：`title`、`description`、`category` 为必填 string；`tags?: string[]`、`favorite?: boolean`、`favoritable?: boolean`。事件 `open()`、`favorite()`；`cover` 插槽为封面，建议 SVG 或已获授权的本地图片。

标题点击触发 open，收藏是独立按钮，避免嵌套交互。收藏是否持久化由宿主决定。当前卡片适合打开站内详情；若移植后用于外部链接，标题应适配为真实 a 链接。

## PortfolioLayout / WorkbenchLayout

PortfolioLayout：`title` 必填、`description` 可选、`eyebrow='PERSONAL WORKSPACE'`；插槽 `default`、`actions`、`footer`。

WorkbenchLayout：`title` 必填、`description` 可选；插槽 `default`（画布）、`controls`（参数）、`actions`、`footer`。桌面以画布 + 300px 参数布局，小屏堆叠；容器可自行覆盖布局规则。

两类布局只提供结构，不自动生成导航、卡片或业务控制。完整示例在 src/views/Toolbox.vue 和 src/views/Robotics.vue，容器宽度预览在 src/views/Layouts.vue。

## 附加内部组件

BrandMark 为原创 SVG 山峰，支持 size（默认 38）和 mono。TerrainArt 为原创装饰性等高线，已标记 aria-hidden。ArmScene 是二维双臂原型画布，以 angles 数组 `[leftQ1,leftQ2,rightQ1,rightQ2]` 驱动，单位为度，并提供末端位置文本描述。它不表示三维、碰撞或硬件控制能力。

## NumberControl (0.2.0)

Required: label, modelValue, min, max. Optional: step=1, unit='', disabled=false. Emits update:modelValue for finite values; number input commits on change, range on input. Does not silently clamp number input; domain logic retains validation and unreachable states.

```vue
<NumberControl v-model="angle" label="q1" :min="-180" :max="180" unit="deg" />
```

Dialog adds panelClass for domain-specific modal sizing without duplicating focus, Escape or backdrop behavior.
