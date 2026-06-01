# NOOS-DID 设计系统规范 v3.0
## 机械科技 HUD 风格

**设计理念**: Military Tech · Precision · Terminal Interface

---

## 一、色彩系统 (Color System)

### 1.1 主色调 - 青蓝霓虹 (Primary - Cyan Neon)

```
NOOS Cyan (主品牌色)
├─ #00D4FF - Primary (边框、文字、按钮)
├─ #33DFFF - Light (悬停高亮)
└─ #0099CC - Dark (按下状态)

用途：
- 所有边框线条
- 主要文字和标签
- 激活状态指示
- 发光效果
```

### 1.2 背景色系 (Background)

```
Deep Black Layers
├─ #0a0e14 - Deep Space (页面主背景)
├─ #000000 - Pure Black (输入框内部、卡片背景)
└─ #0a0e14/50 - Semi-transparent (浮层、遮罩)
```

### 1.3 功能色 (Functional Colors)

```
Success (成功/可用)
└─ #00FF88 - Neon Green

Warning (警告/价格)
└─ #FBBF24 - Gold

Error (错误/已占用)
└─ #FF3366 - Red

Neutral (中性/禁用)
├─ #666677 - Gray Medium
└─ #4A4A5C - Gray Dark
```

### 1.4 文本色阶 (Text Hierarchy)

```
├─ #FFFFFF - Primary Text (标题、重要信息)
├─ #00D4FF - Accent Text (强调、链接、激活)
├─ #A1A1B5 - Secondary Text (正文、描述)
├─ #666677 - Tertiary Text (辅助、提示)
└─ #4A4A5C - Disabled Text (禁用状态)
```

### 1.5 色彩使用规则

```
✅ DO:
- 大面积使用深黑色背景
- 用青色作为所有交互元素的边框
- 功能色仅用于状态指示（成功/警告/错误）
- 保持高对比度（文字 vs 背景）

❌ DON'T:
- 不使用渐变色
- 不使用圆角（除特殊情况）
- 不使用柔和的中间色
- 避免低对比度组合
```

---

## 二、字体系统 (Typography)

### 2.1 字体家族 (Font Family)

```
等宽字体 (Monospace - 全局使用)
├─ Primary: 'JetBrains Mono', monospace
└─ Fallback: 'Courier New', monospace

权重 (Weights):
├─ 400 - Regular (正文、描述)
├─ 500 - Medium (标签、辅助)
├─ 600 - Semibold (小标题)
└─ 700 - Bold (标题、强调)
```

### 2.2 字号层级 (Font Scale)

```
Display (超大显示)
├─ 80px/88px - Hero Title (首屏主标题)
└─ 64px/72px - Section Title (区块标题)

Headings (标题)
├─ H1: 48px/56px - 主标题
├─ H2: 36px/44px - 副标题
├─ H3: 24px/32px - 三级标题
└─ H4: 20px/28px - 四级标题

Body (正文)
├─ Large:  32px/40px - 输入框文字
├─ XL:     24px/32px - 重要文本
├─ L:      18px/28px - 强调正文
├─ M:      16px/24px - 标准正文
└─ S:      14px/20px - 辅助文本

Small (微文本)
├─ XS:     12px/16px - 标签、提示
├─ XXS:    11px/14px - 导航链接
└─ XXXS:   10px/12px - 系统信息、状态栏
```

### 2.3 文字样式规则

```
字母大写 (Uppercase)
- 所有导航链接
- 所有按钮文字
- 区块标题
- 状态标签
- 输入提示

字母间距 (Letter Spacing)
├─ 0.2em - 大标题
├─ 0.15em - 标签、导航
└─ Normal - 正文、描述

对齐方式
├─ Left - 正文、描述、列表
├─ Center - 状态信息、数值
└─ Monospace - 所有数字、代码、地址
```

---

## 三、边框与描边 (Borders & Strokes)

### 3.1 边框粗细 (Border Width)

```
层级系统:
├─ 1px  - 分隔线、弱边框
├─ 2px  - 常规边框、卡片
├─ 3px  - 强调边框
└─ 4px  - 主要操作区（输入框、关键区域）

特殊边框:
└─ 2px + glow - 发光边框（激活状态）
```

### 3.2 边框样式 (Border Styles)

```
Solid Border (实线边框)
- 所有组件默认样式
- 颜色: #00D4FF (主色)
- 不使用虚线或点线

Corner Markers (角落标记)
- L型边框：仅绘制四角
- 尺寸：20px × 20px
- 用途：页面四角、卡片装饰
```

### 3.3 边框透明度 (Border Opacity)

```
├─ border-[#00D4FF]     - 100% (主输入框、按钮)
├─ border-[#00D4FF]/50  - 50%  (次级边框)
├─ border-[#00D4FF]/30  - 30%  (弱化边框)
└─ border-white/[0.05]  - 5%   (极微弱分隔线)
```

---

## 四、间距系统 (Spacing)

### 4.1 间距标准 (基于4px网格)

```
├─ 4px   - XXS (紧密元素)
├─ 8px   - XS  (小间距)
├─ 12px  - SM  (标准小)
├─ 16px  - M   (标准中)
├─ 20px  - L   (标准大)
├─ 24px  - XL  (区块间距)
├─ 32px  - 2XL (章节间距)
├─ 48px  - 3XL (大区块)
└─ 64px  - 4XL (页面级间距)
```

### 4.2 组件内边距 (Padding)

```
按钮 (Buttons)
├─ 小: px-6 py-2    (24px × 8px)
├─ 中: px-8 py-4    (32px × 16px)
└─ 大: px-12 py-6   (48px × 24px)

输入框 (Input)
├─ 垂直: py-5       (20px)
└─ 水平: px-6       (24px)

卡片 (Cards)
├─ 小: p-4          (16px)
├─ 中: p-6          (24px)
└─ 大: p-8          (32px)
```

---

## 五、核心组件规范 (Components)

### 5.1 域名输入框 (Domain Input - 最重要组件)

```
Container:
├─ Border: 4px solid #00D4FF
├─ Background: #000000
├─ Shadow: 0 0 50px rgba(0,212,255,0.3)
├─ Glow: -inset 4px blur-[40px] #00D4FF/20
└─ Padding: 32px (p-8)

Input Field:
├─ Border: 2px solid #00D4FF
├─ Background: #000000
├─ Height: 60px (py-5)
├─ Font Size: 32px (text-3xl)
├─ Font Family: 'JetBrains Mono'
├─ Text Transform: uppercase
├─ Letter Spacing: 0.05em
└─ Placeholder: #666677

Prefix (>_):
├─ Width: 60px (px-5)
├─ Background: #00D4FF/10
├─ Border Right: 2px solid #00D4FF
├─ Color: #00D4FF
└─ Font Weight: Bold

Suffix (.noos):
├─ Width: auto (px-6)
├─ Background: #00D4FF/10
├─ Border Left: 2px solid #00D4FF
├─ Color: #00D4FF
└─ Font Size: 24px
```

### 5.2 按钮 (Buttons)

```
Primary Button (SEARCH):
├─ Background: #00D4FF (实心)
├─ Text Color: #000000 (黑色)
├─ Border: 2px solid #00D4FF
├─ Padding: 48px × 24px (px-12 py-6)
├─ Font Size: 16px
├─ Font Weight: Bold
├─ Letter Spacing: 0.1em
├─ Hover: bg-[#00D4FF]/90 + shadow增强
└─ Active: scale-[0.98]

Secondary Button:
├─ Background: Transparent
├─ Border: 2px solid #00D4FF
├─ Text Color: #00D4FF
├─ Hover: bg-[#00D4FF]/10
└─ Active: bg-[#00D4FF]/20

Ghost Button:
├─ Background: Transparent
├─ Border: 1px solid #666677
├─ Text Color: #666677
├─ Hover: border-[#00D4FF], color-[#00D4FF]
```

### 5.3 状态卡片 (Status Cards)

```
Layout:
├─ Border: 2px solid #00D4FF/30
├─ Background: #000000/50
├─ Padding: 16px (p-4)
└─ Corner Markers: 可选L型角标

Content:
├─ Label: text-xs, #00D4FF, uppercase, tracking-wider
├─ Value: text-sm, bold
└─ Icon: 8px square, 状态色
```

### 5.4 导航栏 (Navigation)

```
Top Bar:
├─ Height: 60px
├─ Background: #0a0e14/90
├─ Backdrop Blur: blur-sm
├─ Border Bottom: 1px solid #00D4FF/30
└─ Padding: 32px (px-8)

Nav Links:
├─ Font Size: 11px (text-xs)
├─ Font Weight: Regular
├─ Letter Spacing: 0.15em
├─ Color: #A1A1B5
├─ Hover: #00D4FF + bg-[#00D4FF]/10
├─ Padding: 16px × 8px (px-4 py-2)
└─ Border: 1px transparent → #00D4FF/30
```

### 5.5 功能区块 (Feature Blocks)

```
Container:
├─ Border: 2px solid #00D4FF/30
├─ Background: #000000/30
├─ Padding: 24px (p-6)
└─ Corner Markers: L型角标 (3px × 12px)

角标样式:
├─ Top-Left: border-l-2 border-t-2
├─ Top-Right: border-r-2 border-t-2
├─ Bottom-Left: border-l-2 border-b-2
└─ Bottom-Right: border-r-2 border-b-2

Content:
├─ ID Badge: px-2 py-1, border-[#00D4FF]/50
├─ Title: text-xl, bold, uppercase
├─ Subtitle: text-xs, #00D4FF, tracking-wider
└─ Description: text-sm, #A1A1B5
```

---

## 六、特效系统 (Effects)

### 6.1 发光效果 (Glow)

```
主输入框发光:
box-shadow: 0 0 50px rgba(0,212,255,0.3);

外层光晕:
filter: blur(40px);
background: #00D4FF/20;

按钮悬停发光:
box-shadow: 0 0 30px rgba(0,212,255,0.6);
```

### 6.2 网格背景 (Grid Background)

```
Grid Pattern:
background-image: 
  linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px),
  linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px);
background-size: 50px 50px;
opacity: 0.15;
```

### 6.3 扫描线效果 (Scanline)

```
background: repeating-linear-gradient(
  0deg,
  rgba(0,212,255,0.1) 0px,
  transparent 2px,
  transparent 4px
);
opacity: 0.05;
```

### 6.4 动画效果 (Animations)

```
脉冲动画 (Pulse):
animation: pulse 2s ease-in-out infinite;
用途: 状态指示灯、加载状态

悬停动画 (Hover):
transition: all 0.2s ease-out;
transform: scale(1.02);

点击动画 (Active):
transform: scale(0.98);
transition: transform 0.1s;
```

---

## 七、布局规范 (Layout)

### 7.1 页面结构

```
┌─────────────────────────────────────┐
│  Top Status Bar (60px)              │ ← 系统状态
├─────────────────────────────────────┤
│  Navigation (72px)                  │ ← 主导航
├─────────────────────────────────────┤
│                                     │
│  Main Content Area                  │
│  ├─ Max Width: 1400px              │
│  └─ Padding: 32px                   │
│                                     │
├─────────────────────────────────────┤
│  Bottom Status Bar (40px)           │ ← 系统信息
└─────────────────────────────────────┘
```

### 7.2 网格系统

```
Container:
├─ Max Width: 1400px
├─ Padding: 32px (Desktop) / 20px (Mobile)
└─ Margin: 0 auto (居中)

Grid Columns:
├─ Mobile: 4 columns
├─ Tablet: 8 columns
└─ Desktop: 12 columns

Gap:
├─ Mobile: 16px
└─ Desktop: 24px
```

### 7.3 响应式断点

```
├─ Mobile:  < 768px
├─ Tablet:  768px - 1024px
└─ Desktop: > 1024px
```

---

## 八、交互规范 (Interactions)

### 8.1 悬停状态 (Hover)

```
边框:
- 普通 → 发光边框
- border-[#00D4FF]/30 → border-[#00D4FF]

背景:
- 透明 → 10% 青色填充
- bg-transparent → bg-[#00D4FF]/10

文字:
- 灰色 → 青色
- #A1A1B5 → #00D4FF
```

### 8.2 聚焦状态 (Focus)

```
输入框:
├─ Border: border-[#00D4FF]
├─ Shadow: 0 0 40px rgba(0,212,255,0.4)
└─ Text Color: #00D4FF (输入时)
```

### 8.3 激活状态 (Active)

```
按钮:
└─ transform: scale(0.98)

链接:
└─ color: #00D4FF, bg-[#00D4FF]/20
```

### 8.4 禁用状态 (Disabled)

```
├─ Opacity: 0.5
├─ Cursor: not-allowed
└─ 移除所有交互效果
```

---

## 九、图标系统 (Icons)

### 9.1 图标规格

```
风格: Line Icons (线性图标)
├─ Stroke Width: 2px
├─ Corner: Sharp (直角，不圆角)
└─ Color: 继承父元素颜色

尺寸规格:
├─ XS: 12px × 12px
├─ S:  16px × 16px
├─ M:  20px × 20px
└─ L:  24px × 24px
```

### 9.2 系统图标

```
常用图标:
├─ 连接钱包: Wallet icon
├─ 搜索: Search icon (放大镜)
├─ 状态: Square indicators
├─ 导航: Arrow icons
└─ 关闭: X icon
```

---

## 十、特殊元素 (Special Elements)

### 10.1 角落瞄准线 (Corner Reticles)

```
位置: 页面四角
尺寸: 80px × 80px
边框: 2px solid #00D4FF
透明度: 60%
距离边缘: 32px
```

### 10.2 状态指示灯 (Status Indicators)

```
在线状态:
├─ Size: 8px × 8px (w-2 h-2)
├─ Background: #00FF88
├─ Animation: pulse
└─ Position: 标签左侧

其他状态:
├─ 警告: #FBBF24
├─ 错误: #FF3366
└─ 离线: #666677
```

### 10.3 系统时间显示

```
Format: HH:MM:SS (24小时制)
Font: JetBrains Mono
Size: 10px
Color: #00D4FF
Update: 每秒刷新
```

### 10.4 坐标显示

```
Format: "LAT: XX.XXXX° N / LONG: XX.XXXX° W"
Font: JetBrains Mono
Size: 10px
Color: #666677
Letter Spacing: 0.05em
```

---

## 十一、文案规范 (Copy Guidelines)

### 11.1 语气与风格

```
风格定位: 军事/技术/简洁

✅ 推荐:
- "SYSTEM ONLINE"
- "INPUT REQUIRED"
- "DEPLOY AGENT"
- "NETWORK STATUS"

❌ 避免:
- "欢迎使用"
- "请输入..."
- 过度友好的语气
```

### 11.2 大小写规则

```
全部大写 (UPPERCASE):
- 按钮文字
- 导航链接
- 状态标签
- 系统提示
- 区块标题

正常大小写:
- 长文本描述
- 帮助文档
```

---

## 十二、导出到 Figma 指南

### 12.1 颜色变量 (Color Variables)

```
创建 Color Styles:
├─ NOOS/Primary/Cyan      → #00D4FF
├─ NOOS/Background/Deep   → #0a0e14
├─ NOOS/Background/Black  → #000000
├─ NOOS/Success/Green     → #00FF88
├─ NOOS/Warning/Gold      → #FBBF24
├─ NOOS/Text/Primary      → #FFFFFF
├─ NOOS/Text/Secondary    → #A1A1B5
└─ NOOS/Text/Tertiary     → #666677
```

### 12.2 文字样式 (Text Styles)

```
创建 Text Styles:
├─ NOOS/Display/Hero      → 80px/88px, Bold
├─ NOOS/H1/Title          → 48px/56px, Bold
├─ NOOS/H2/Subtitle       → 36px/44px, Bold
├─ NOOS/Body/Large        → 32px/40px, Regular
├─ NOOS/Body/Medium       → 16px/24px, Regular
├─ NOOS/Label/Small       → 12px/16px, Medium
└─ NOOS/System/Tiny       → 10px/12px, Regular

全部使用: JetBrains Mono
```

### 12.3 效果样式 (Effect Styles)

```
创建 Effect Styles:
├─ NOOS/Glow/Primary      → box-shadow: 0 0 50px #00D4FF/30
├─ NOOS/Glow/Button       → box-shadow: 0 0 30px #00D4FF/60
├─ NOOS/Border/Primary    → 4px solid #00D4FF
└─ NOOS/Border/Secondary  → 2px solid #00D4FF/30
```

### 12.4 组件库 (Components)

```
创建 Components:
├─ Button/Primary
├─ Button/Secondary
├─ Input/Domain
├─ Card/Status
├─ Card/Feature
├─ Navigation/Link
└─ Badge/Label

使用 Auto Layout 和 Variants
```

### 12.5 导出设置

```
Export Settings:
├─ Scale: 1x, 2x
├─ Format: PNG (图标), SVG (矢量)
├─ Naming: kebab-case
└─ Organize: 按组件类型分文件夹
```

---

## 十三、开发交付清单

### 13.1 必需资源

```
✅ 设计稿 (Figma)
├─ 所有页面设计稿
├─ 组件库 (Components)
├─ 响应式变体 (Mobile/Tablet/Desktop)
└─ 交互原型 (Prototype)

✅ 设计资源
├─ 图标 SVG 文件
├─ 网格背景图案
└─ 特效示例 (动画)

✅ 代码资源
├─ Tailwind Config (色彩变量)
├─ CSS 变量文件
└─ 组件代码示例
```

### 13.2 技术栈建议

```
前端框架: React 18+
样式方案: Tailwind CSS v4
字体加载: Google Fonts
图标库: Lucide React
动画库: Framer Motion (可选)
```

---

## 十四、版本历史

```
v3.0 - 2024 机械科技HUD风格
├─ 完全重构为军事科技风格
├─ 采用等宽字体系统
├─ 引入网格背景和扫描线
└─ 强化边框和发光效果

v2.0 - 2024 磨砂玻璃明亮风格 (已弃用)
v1.0 - 2024 暗黑渐变风格 (已弃用)
```

---

## 使用授权

本设计系统专为 NOOS-DID 项目开发，遵循项目内部使用规范。

**Last Updated**: 2024
**Design Lead**: NOOS Team
**Contact**: design@noos.ai
