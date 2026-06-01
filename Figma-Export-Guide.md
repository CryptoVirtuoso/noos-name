# NOOS-DID Figma 导出指南
## 从设计规范到 Figma 的完整实施步骤

---

## 第一步：创建 Figma 文件结构

### 1.1 创建新文件

```
文件名: NOOS-DID Design System
组织结构:
├─ 📄 Cover (封面页)
├─ 🎨 Color System (色彩系统)
├─ 🔤 Typography (字体系统)
├─ 📦 Components (组件库)
├─ 📱 Pages (页面设计)
└─ 📋 Documentation (文档说明)
```

---

## 第二步：设置颜色变量 (Color Variables)

### 2.1 创建颜色样式

**操作路径**: 右侧面板 → Fill → Style Icon → Create Style

#### 主色系统

```
名称格式: NOOS/[Category]/[Name]

创建以下颜色:

Primary Colors:
├─ NOOS/Primary/Cyan          #00D4FF
├─ NOOS/Primary/Cyan-Light    #33DFFF
└─ NOOS/Primary/Cyan-Dark     #0099CC

Background Colors:
├─ NOOS/Background/Deep       #0a0e14
├─ NOOS/Background/Black      #000000
└─ NOOS/Background/Semi       #0a0e14 (50% opacity)

Functional Colors:
├─ NOOS/Success/Green         #00FF88
├─ NOOS/Warning/Gold          #FBBF24
├─ NOOS/Error/Red             #FF3366
├─ NOOS/Info/Blue             #00D4FF

Text Colors:
├─ NOOS/Text/Primary          #FFFFFF
├─ NOOS/Text/Accent           #00D4FF
├─ NOOS/Text/Secondary        #A1A1B5
├─ NOOS/Text/Tertiary         #666677
└─ NOOS/Text/Disabled         #4A4A5C

Border Colors:
├─ NOOS/Border/Primary        #00D4FF (100%)
├─ NOOS/Border/Medium         #00D4FF (50% opacity)
├─ NOOS/Border/Light          #00D4FF (30% opacity)
└─ NOOS/Border/Subtle         #FFFFFF (5% opacity)
```

### 2.2 使用颜色变量

在 Figma 中：
1. 选择元素
2. 点击 Fill 色块
3. 点击右侧 Style 图标
4. 选择对应的颜色样式

---

## 第三步：设置文字样式 (Text Styles)

### 3.1 安装字体

**字体名称**: JetBrains Mono

**安装方式**:
1. 访问 https://fonts.google.com/specimen/JetBrains+Mono
2. 下载字体文件
3. 安装到系统
4. 重启 Figma

### 3.2 创建文字样式

**操作路径**: 右侧面板 → Text → Style Icon → Create Style

```
Display Styles:
├─ NOOS/Display/Hero
│   ├─ Font: JetBrains Mono
│   ├─ Weight: Bold (700)
│   ├─ Size: 80px
│   ├─ Line Height: 88px (110%)
│   ├─ Letter Spacing: 2%
│   └─ Text Transform: Uppercase

├─ NOOS/Display/Section
│   ├─ Font: JetBrains Mono
│   ├─ Weight: Bold (700)
│   ├─ Size: 64px
│   └─ Line Height: 72px

Heading Styles:
├─ NOOS/H1/Title
│   ├─ Size: 48px, Line: 56px, Weight: Bold
│
├─ NOOS/H2/Subtitle
│   ├─ Size: 36px, Line: 44px, Weight: Bold
│
├─ NOOS/H3/Section
│   ├─ Size: 24px, Line: 32px, Weight: Bold
│
└─ NOOS/H4/Small
    ├─ Size: 20px, Line: 28px, Weight: Semibold

Body Styles:
├─ NOOS/Body/Input
│   ├─ Size: 32px, Line: 40px, Weight: Regular
│   └─ Text Transform: Uppercase, Tracking: 5%
│
├─ NOOS/Body/XLarge
│   ├─ Size: 24px, Line: 32px, Weight: Regular
│
├─ NOOS/Body/Large
│   ├─ Size: 18px, Line: 28px, Weight: Regular
│
├─ NOOS/Body/Medium
│   ├─ Size: 16px, Line: 24px, Weight: Regular
│
└─ NOOS/Body/Small
    ├─ Size: 14px, Line: 20px, Weight: Regular

Label Styles:
├─ NOOS/Label/Medium
│   ├─ Size: 12px, Line: 16px, Weight: Medium
│   ├─ Text Transform: Uppercase
│   └─ Letter Spacing: 10%
│
├─ NOOS/Label/Small
│   ├─ Size: 11px, Line: 14px, Weight: Regular
│   └─ Text Transform: Uppercase, Tracking: 15%
│
└─ NOOS/Label/Tiny
    ├─ Size: 10px, Line: 12px, Weight: Regular
    └─ Text Transform: Uppercase, Tracking: 20%
```

---

## 第四步：创建效果样式 (Effect Styles)

### 4.1 创建阴影/发光效果

**操作路径**: 右侧面板 → Effects → Style Icon → Create Style

```
Glow Effects:
├─ NOOS/Glow/Primary
│   ├─ Type: Drop Shadow
│   ├─ X: 0, Y: 0
│   ├─ Blur: 50px
│   ├─ Color: #00D4FF, Opacity: 30%
│
├─ NOOS/Glow/Strong
│   ├─ Blur: 50px
│   ├─ Color: #00D4FF, Opacity: 60%
│
├─ NOOS/Glow/Button
│   ├─ Blur: 30px
│   ├─ Color: #00D4FF, Opacity: 60%
│
└─ NOOS/Glow/Subtle
    ├─ Blur: 20px
    ├─ Color: #00D4FF, Opacity: 20%

Inner Glow:
└─ NOOS/Inner-Glow/Input
    ├─ Type: Inner Shadow
    ├─ Blur: 20px
    ├─ Color: #00D4FF, Opacity: 10%
```

### 4.2 创建背景效果

```
Background Blur:
└─ NOOS/Blur/Backdrop
    ├─ Type: Background Blur
    ├─ Amount: 4px
```

---

## 第五步：创建组件 (Components)

### 5.1 按钮组件 (Button Component)

#### 创建主按钮 (Primary Button)

**步骤**:
1. 创建 Frame: 宽度 auto, 高度 48px
2. 设置 Auto Layout:
   - Direction: Horizontal
   - Padding: 48px × 24px
   - Gap: 8px
3. 添加文字: "SEARCH"
4. 样式设置:
   - Fill: #00D4FF
   - Stroke: 2px, #00D4FF
   - Text: #000000, Bold, 16px
   - Effect: NOOS/Glow/Button

**创建 Variants**:
```
Property: State
├─ Default
├─ Hover (增加发光强度)
├─ Active (scale 98%)
└─ Disabled (opacity 50%)

Property: Size
├─ Small (px-6 py-2)
├─ Medium (px-8 py-4)
└─ Large (px-12 py-6)
```

#### 创建次级按钮 (Secondary Button)

```
Fill: Transparent
Stroke: 2px, #00D4FF
Text: #00D4FF
Hover: Fill #00D4FF/10
```

### 5.2 输入框组件 (Input Component)

**主容器**:
```
Frame:
├─ Auto Layout: Horizontal
├─ Border: 4px solid #00D4FF
├─ Fill: #000000
├─ Effect: NOOS/Glow/Primary
└─ Padding: 0

子元素:
├─ Prefix Frame (>_)
│   ├─ Width: 60px
│   ├─ Fill: #00D4FF/10
│   ├─ Border Right: 2px #00D4FF
│   └─ Text: #00D4FF, Bold
│
├─ Input Field
│   ├─ Width: Fill
│   ├─ Fill: Transparent
│   ├─ Placeholder: "ENTER_AGENT_NAME"
│   └─ Text Style: NOOS/Body/Input
│
└─ Suffix Frame (.NOOS)
    ├─ Width: auto
    ├─ Fill: #00D4FF/10
    ├─ Border Left: 2px #00D4FF
    └─ Text: #00D4FF, 24px, Bold
```

### 5.3 状态卡片 (Status Card)

```
Frame:
├─ Border: 2px solid #00D4FF/30
├─ Fill: #000000/50
├─ Padding: 16px
├─ Auto Layout: Vertical, Gap: 8px

Content:
├─ Label (Text)
│   ├─ Style: NOOS/Label/Small
│   ├─ Color: #00D4FF
│   └─ Text: "AVAILABILITY"
│
└─ Value (Auto Layout)
    ├─ Status Dot (8×8px circle, #00FF88)
    ├─ Text: "CHECKING..."
    └─ Gap: 8px
```

### 5.4 功能区块 (Feature Block)

```
Frame:
├─ Border: 2px solid #00D4FF/30
├─ Fill: #000000/30
├─ Padding: 24px
├─ Corner Markers: 4个角的L型边框

Corner Marker Component:
├─ Size: 12×12px
├─ 仅显示两条边的边框
├─ Stroke: 2px, #00D4FF
├─ Position: Absolute
└─ Variants: TL, TR, BL, BR
```

---

## 第六步：创建页面设计

### 6.1 背景图层设置

**创建背景 Frame**:
```
Frame: 1920×1080 (Desktop)
Fill 1: #0a0e14 (纯色)
Fill 2: Grid Pattern (图案)
Fill 3: Scanline (图案)
```

**创建网格图案**:
1. 创建 50×50px Frame
2. 添加横线和竖线 (1px, #00D4FF, 30%)
3. 导出为图片
4. 作为 Pattern Fill 使用
5. 设置 Opacity: 15%

**创建扫描线**:
1. 创建重复的水平线
2. 间距 4px
3. Opacity: 5%

### 6.2 角落瞄准线

**创建组件**:
```
Frame: 80×80px
Border:
├─ Top: 2px solid #00D4FF
├─ Left: 2px solid #00D4FF
└─ Other: 0

Position:
├─ Top-Left: (32px, 32px)
├─ Top-Right: (32px, 32px) - rotate 90°
├─ Bottom-Left: (32px, 32px) - rotate -90°
└─ Bottom-Right: (32px, 32px) - rotate 180°

Opacity: 60%
```

### 6.3 状态栏 (Status Bar)

**顶部状态栏**:
```
Frame:
├─ Width: Full width
├─ Height: 60px
├─ Fill: #0a0e14/90
├─ Border Bottom: 1px solid #00D4FF/30
├─ Auto Layout: Space Between
├─ Padding: 32px

Left Section:
├─ Status Indicator (绿色点 + "SYSTEM ONLINE")
├─ Divider (|)
└─ Protocol Info

Right Section:
├─ Network Info
├─ Divider (|)
└─ Real-time Clock
```

---

## 第七步：创建响应式设计

### 7.1 创建多个画板

```
Desktop:
├─ 1920×1080 (Full HD)
└─ 1440×900 (Standard)

Tablet:
└─ 768×1024 (iPad)

Mobile:
└─ 375×812 (iPhone)
```

### 7.2 使用 Auto Layout

**所有组件必须使用 Auto Layout**:
- 方便响应式调整
- 自动适应内容变化
- 减少手动维护

### 7.3 响应式规则

```
Desktop → Tablet:
├─ 减少 Padding (32px → 24px)
├─ 调整字号 (32px → 24px)
└─ 简化布局 (3列 → 2列)

Tablet → Mobile:
├─ 单列布局
├─ 隐藏次要信息
├─ 增大按钮尺寸
└─ 简化导航为汉堡菜单
```

---

## 第八步：创建交互原型

### 8.1 设置原型流程

**主要交互流程**:
```
1. 首页 → 点击输入框 → 聚焦状态
2. 输入域名 → 实时字符计数
3. 点击 SEARCH → 加载状态 → 结果页
4. 点击 CONNECT WALLET → 钱包选择弹窗
```

### 8.2 添加交互动效

**悬停效果** (Hover):
```
Trigger: While Hovering
Action: Change to [Hover Variant]
Animation: Ease Out, 200ms
```

**点击效果** (Active):
```
Trigger: While Pressing
Action: Change to [Active Variant]
Animation: Ease Out, 100ms
```

**聚焦效果** (Focus):
```
Trigger: On Click
Action: Change to [Focus State]
Animation: Smart Animate, 300ms
```

---

## 第九步：组织与命名规范

### 9.1 图层命名规范

```
格式: [Type]/[Component]/[Element]

示例:
├─ Button/Primary/Default
├─ Input/Domain/Container
├─ Card/Status/Label
└─ Icon/Search/24px

使用 Kebab-case 或 PascalCase
保持一致性
```

### 9.2 文件组织

```
Pages:
├─ 📄 Cover
│   └─ 项目信息、版本号
│
├─ 🎨 Design System
│   ├─ Colors
│   ├─ Typography
│   ├─ Spacing
│   └─ Effects
│
├─ 📦 Components
│   ├─ Buttons
│   ├─ Inputs
│   ├─ Cards
│   └─ Navigation
│
├─ 📱 Desktop
│   ├─ Home
│   ├─ Search Results
│   └─ My Domains
│
├─ 📱 Tablet
└─ 📱 Mobile
```

---

## 第十步：导出资源

### 10.1 导出设置

**图标导出**:
```
Format: SVG
Scale: 1x
Include: "id" attribute
Naming: kebab-case
```

**图片导出**:
```
Format: PNG
Scale: 1x, 2x, 3x
Naming: [component-name]@[scale]x.png
```

**组件导出**:
```
使用 Figma Dev Mode
生成 CSS 代码
提取颜色值、间距值
```

### 10.2 导出清单

```
✅ 导出内容:
├─ 所有图标 SVG
├─ 背景图案
├─ Logo 资源 (多尺寸)
├─ 截图示例
└─ Style Guide PDF
```

---

## 第十一步：开发交接

### 11.1 Figma Dev Mode

**启用开发模式**:
1. 点击右上角 "Dev Mode"
2. 选择组件查看代码
3. 复制 CSS 属性值

### 11.2 Inspect 面板使用

**查看元素属性**:
```
选择元素后查看:
├─ Size & Position
├─ Colors & Fills
├─ Typography
├─ Effects
└─ Auto Layout 设置
```

### 11.3 导出 Design Tokens

**颜色 Tokens**:
```json
{
  "noos-cyan": "#00D4FF",
  "noos-background": "#0a0e14",
  "noos-success": "#00FF88",
  "noos-warning": "#FBBF24"
}
```

**间距 Tokens**:
```json
{
  "spacing-xs": "8px",
  "spacing-sm": "16px",
  "spacing-md": "24px",
  "spacing-lg": "32px"
}
```

---

## 第十二步：版本管理

### 12.1 文件版本

```
命名格式: NOOS-DID-Design-System-v[X.Y]

版本规则:
├─ v1.0 - 初始版本
├─ v1.1 - 小改动
├─ v2.0 - 大改版
└─ v2.1-beta - 测试版本
```

### 12.2 更新日志

在 Cover 页记录:
```
Version History:
├─ v3.0 (2024-XX-XX)
│   └─ 机械科技风格重构
│
├─ v2.0 (2024-XX-XX)
│   └─ 明亮磨砂玻璃风格
│
└─ v1.0 (2024-XX-XX)
    └─ 初始暗黑风格
```

---

## 第十三步：团队协作

### 13.1 分享设置

**设置权限**:
```
├─ Can View - 查看者
├─ Can Edit - 编辑者
└─ Can Admin - 管理员
```

### 13.2 评论与反馈

**使用评论功能**:
1. 点击 C 键进入评论模式
2. 点击元素添加评论
3. @提及团队成员
4. 跟踪反馈状态

### 13.3 Library 分享

**发布为 Library**:
1. 点击文件名旁边的向下箭头
2. 选择 "Publish Library"
3. 添加更新说明
4. 团队成员可在其他文件中使用组件

---

## 常见问题 (FAQ)

### Q1: 字体显示不正确？
**A**: 确保安装了 JetBrains Mono 字体，重启 Figma

### Q2: 如何保持颜色一致性？
**A**: 始终使用 Color Styles，不要直接使用颜色值

### Q3: 组件如何保持同步更新？
**A**: 使用 Library 功能，修改主文件会自动通知使用者

### Q4: 如何导出开发者友好的规范？
**A**: 使用 Figma Dev Mode + 插件如 "Design Tokens"

### Q5: 响应式设计如何实现？
**A**: 使用 Auto Layout + Constraints + Multiple Frames

---

## 推荐插件

```
必装插件:
├─ Iconify - 图标库
├─ Content Reel - 内容填充
├─ Autoflow - 流程图
├─ Remove BG - 背景移除
└─ Design Lint - 设计规范检查

可选插件:
├─ Stark - 无障碍检查
├─ Figma Tokens - Design Tokens
└─ Similayer - 批量选择相似图层
```

---

## 学习资源

```
官方资源:
├─ Figma Learn: https://help.figma.com
├─ Best Practices: https://www.figma.com/best-practices
└─ Community: https://www.figma.com/community

设计系统参考:
├─ Material Design
├─ Apple Human Interface Guidelines
└─ Carbon Design System
```

---

**完成这些步骤后，你将拥有一个完整的、可供开发使用的 Figma 设计系统！**

祝设计愉快！🎨
