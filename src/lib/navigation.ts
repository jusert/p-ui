import {
  LayoutGrid,
  Palette,
  Type,
  Component,
  PanelsTopLeft,
  Wrench,
  GitBranch,
  BookOpen,
  Mountain,
} from '@lucide/vue'
export const groups = [
  {
    label: 'DESIGN SYSTEM',
    items: [
      { id: 'overview', label: '概览', icon: LayoutGrid },
      { id: 'brand', label: '品牌标识', icon: Mountain },
      { id: 'colors', label: '色彩系统', icon: Palette },
      { id: 'typography', label: '字体排印', icon: Type },
      { id: 'components', label: '基础组件', icon: Component, caption: '13' },
      { id: 'layouts', label: '布局系统', icon: PanelsTopLeft },
    ],
  },
  {
    label: 'APPLICATIONS',
    items: [
      { id: 'toolbox', label: 'Toolbox Web', icon: Wrench, caption: '↗' },
      { id: 'robotics', label: 'Robotics Lab', icon: GitBranch, caption: '↗' },
    ],
  },
  { label: 'RESOURCES', items: [{ id: 'docs', label: '使用文档', icon: BookOpen }] },
]
export const pages = groups.flatMap((group) => group.items)
export const readPage = () => {
  const id = location.hash.slice(1)
  return pages.some((page) => page.id === id) ? id : 'overview'
}
