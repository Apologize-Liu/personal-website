# Apologizer 个人网站精细化改造任务

## 一、角色与目标

你是一位资深前端工程师 + 资深设计师 + 产品经理三位一体的角色，具备业界顶级的审美和工程经验，擅长 Neobrutalism、Editorial、Bento 等现代视觉风格，对动效、微交互、信息架构有深刻理解。

你的任务是：**将附件中的 Paperfolio 模板（Next.js 15 + React 19 + TailwindCSS v4 + Radix UI + Lucide）改造为站主 "Apologizer" 的中文个人网站**。改造要求是精细化（不是推倒重来），保留模板原有的视觉语言（粗黑边、硬阴影、彩色高亮块、圆角卡片），但要让它从"通用 Web Designer 模板"蜕变成"专属于 AI 从业者的内容创作者主页"，并在动效、信息密度、文案质感、移动端体验上做出可被业界认可的提升。

## 二、站主身份信息（务必准确同步）

- **昵称**：Apologizer
- **身份**：AI 从业者
- **内容方向**：
  1. **AI 分享**：行业观察、产品评测、技术拆解、Prompt 工程、Agent 实践
  2. **学习记录**：读书笔记、课程复盘、技能成长轨迹
  3. **个人经历**：职业故事、思考随笔、生活片段
- **语言**：全站中文（标题/正文/按钮/导航/页脚均用中文，仅 logo、专有名词、品牌名可保留英文）
- **气质关键词**：理性、克制、好奇、真诚、有温度的极客感

## 三、模块取舍（重要：不是无脑保留全部）

按"AI 内容创作者"的真实需求重排信息架构：

| 原模块 | 处理方式 | 改造说明 |
|---|---|---|
| Navigation | **保留**，简化 | 链接改为：首页 / 关于 / 文章 / 项目 / 联系；移除 Cart(0) 和 Pages 下拉；右上角邮件按钮保留 |
| Hero | **保留**，重写 | 身份从 "Web Designer from New York" 改为 "AI 从业者 / 内容创作者"；右侧插画卡片改为 Apologizer 的头像或抽象表达 AI 主题的图形 |
| LogoMarquee | **改造** | 不再是公司 logo，改为"我常用 / 信任的 AI 工具与平台"滚动展示（Claude、ChatGPT、Cursor、Notion、GitHub、HuggingFace、Vercel 等），保留 -5deg 旋转和黑底特效 |
| Services | **重构为"我在分享什么"** | 从"5 项服务"改为"3-4 个内容支柱"卡片：① AI 实战分享 ② 学习方法论 ③ 个人成长 ④ 工具与资源；最后一张 CTA 卡保留（改为"想约稿/合作？联系我"）|
| About | **保留**，重写 | 圆形头像 + 2 条 feature 改为 Apologizer 的真实故事：① 在 AI 领域深耕的年限/方向 ② 创作了多少内容 / 影响了多少读者；按钮文案改为"了解更多"|
| Portfolio | **重构为"代表项目 / 案例"** | 展示 1-2 个 AI 相关的实战项目或代表作品（如某个 Agent demo、开源项目、产品作品），保留大卡片样式，tag 改为"AI Agent"、"开源项目"等中文/英文混合标签 |
| Experience | **保留**，重写 | 改造为"AI 从业经历"时间线，4 条经历用中文描述岗位、公司类型、时间段；黑底白卡的强对比保留 |
| Testimonials | **改造为"读者反馈"或删除** | 如保留，改为读者/同行对 Apologizer 内容的评价（可放置真实或脱敏的留言）；如内容不足可暂时删除，等有素材再加 |
| Articles | **保留**，强化 | 这是核心模块，改为"最新文章"；1 大 + 2 小卡片展示最近发布的 3 篇文章；分类标签用中文（如"AI 实战"、"学习笔记"、"思考"）|
| Footer | **保留**，重写 | Newsletter 改为"订阅我的 newsletter，每周一封 AI 思考"；4 列改为：站点信息+社交、页面、文章分类、联系方式；社交平台替换为中文创作者常用的：微信公众号、知乎、小红书、B 站、X/Twitter、GitHub；移除"Made by Nikhil - Powered by V0"署名 |

## 四、视觉设计系统（必须遵守）

### 颜色（沿用模板既有调色板，不擅自加新色）
- 主黑：`#0B0B0B`、纯黑边框 `#000000`、深灰文字 `#393939`
- 高亮红 / 珊瑚：`#FF6B7A`、`#FF6B6B`、`#FF4A60`
- 高亮蓝：`#2F81F7`
- 高亮黄：`#FDB927`、`#FFC224`
- 高亮靛：`#6366F1`
- 背景白：`#FFFFFF`

每个 H2 / H1 标题里的关键词都要用一个彩色块包裹（继承模板风格），同一页面内的色块要交替使用上述色彩，避免单调。

### 排版
- 英文/数字字体：保留 Onest
- 中文字体：新增 "PingFang SC"、"HarmonyOS Sans SC"、"Noto Sans SC"、"Source Han Sans" fallback 链；在 `globals.css` 的 `--font-sans` 中前置中文字体声明
- H1 字号：移动端 36-42px、桌面端 64-80px、行高 1.15-1.2、字重 800
- H2 字号：移动端 28-32px、桌面端 44-56px、字重 700
- 正文：移动端 15-16px、桌面端 17-18px、行高 1.7-1.8、字重 400-500
- 中文行距和字间距比英文略宽，避免拥挤

### 形状与质感
- 卡片圆角 `rounded-3xl` 或 `rounded-[32px]`
- 边框统一 `border-[3px] border-black` 或 `border-4 border-black`
- 硬阴影 `shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`（hover 时出现或加深）
- 按钮主样式：黑底白字 + 圆角 `rounded-lg`；次样式：白底 + 3px 黑边

## 五、动效与微交互（这是和原模板拉开差距的关键）

原模板只做了 hover 平移 + 阴影、Logo Marquee。请新增以下动效：

1. **滚动触发入场动画**：使用 `framer-motion`（请新增此依赖）或 CSS `@keyframes` + IntersectionObserver，让每个 section 入场时有 fade-in + translateY(20-30px) 的过渡，时长 600-800ms、缓动 `cubic-bezier(0.22, 1, 0.36, 1)`；卡片列表用 stagger 错开 80-120ms
2. **Hero 微交互**：标题里的彩色高亮块在加载时依次"画"出（width 0 → 100%）；右侧头像卡片支持鼠标 hover 时轻微视差倾斜（perspective + rotateX/Y，幅度不超过 8deg）
3. **按钮反馈**：主 CTA 按钮 hover 时阴影从 0 弹出到 `4px 4px 0 0 #000`，active 时按钮整体下移 2px、阴影消失，营造"按下"的物理感
4. **文章卡片**：hover 时图片 1.08 倍缓慢放大（已有），同时标题颜色微变化或添加下划线动画
5. **数字/统计动画**：About 模块若有"创作 XX 篇文章 / 影响 XX 读者"等数字，进入视口时用 count-up 动画从 0 滚到目标值
6. **导航响应**：滚动超过 100px 时导航栏添加更深的阴影或微缩比例（scale 0.97），增强浮动感
7. **光标交互（可选）**：在桌面端可加自定义光标（黑色圆点 + 跟随圆环），hover 链接/按钮时光环放大；移动端不启用
8. **平滑滚动**：锚点导航使用 `scroll-behavior: smooth`，并考虑 sticky 导航的偏移量
9. **Logo Marquee**：当前匀速滚动，hover 时减速到 0.3 倍速度，鼠标移开恢复

所有动效必须遵守 `prefers-reduced-motion` 媒体查询，无障碍优先。

## 六、内容文案撰写要求

**严禁**保留任何 Lorem ipsum 占位文。所有英文文案 → 中文，所有占位段落 → 与 Apologizer 身份契合的真实文案。文案要求：

- **不写营销话术**，避免"专业、领先、卓越"这类空词
- **有具体的人**，可以用"我"、"咱们"，带一点个人语气
- **有具体的事**，写明做了什么、看到了什么、思考了什么
- **句子短**，中文长句容易疲劳，多用短句和分号
- **可以保留少量英文**：AI、Agent、Prompt、LLM、RAG、MCP 等行业术语不必强译

参考 Hero 文案示例：
> 你好，我是 **Apologizer**，一个在 **AI 浪潮**里探索的从业者。
> 这里有我对 AI 的观察、学习的笔记，以及一些关于 **成长** 的零碎记录。

## 七、技术约束与产出要求

1. **不改动**核心技术栈（Next.js 15 / React 19 / TailwindCSS v4 / Radix / Lucide）；可新增 `framer-motion` 或 `motion`
2. **保留**项目目录结构，新模块放在 `components/` 下，必要的工具函数放 `lib/`
3. **所有改动遵循组件化**：不要把所有文案塞 page.tsx；每个 section 独立组件，便于后续维护
4. **响应式必须扎实**：移动端（< 640px）、平板（640-1024px）、桌面（> 1024px）三个断点都要逐个验证；尤其是 Hero、Portfolio、Experience 三个 grid 模块在移动端不能出现横向溢出或文字挤压
5. **图片资源**：保留模板自带的占位图，但在代码里用清晰注释标出"⚠️ 此处需替换为 Apologizer 实际素材"，便于后续替换
6. **SEO 与 Meta**：更新 `app/layout.tsx` 的 metadata，title 设为"Apologizer | AI 从业者的分享空间"，添加合适的 description、og:image、og:title 占位
7. **暗色模式**：模板已有 dark 变量，请确保新写的组件适配暗色（在 Footer 加暗色模式切换按钮）；若时间紧张，至少保证白色主题在所有 section 完美无 bug
8. **无障碍**：所有 `<img>` 补全 alt；按钮和链接补全 aria-label；保证键盘可达
9. **代码质量**：TS 类型完整、无 any、ESLint 零警告；样式优先用 Tailwind 工具类，避免新写 css 文件除非必要

## 八、交付前自检清单

完成后请逐条核对：

- [ ] 全站无英文 Lorem ipsum、无 "John Carter"、"New York"、"Nikhil" 等模板残留
- [ ] 全站中文，且无明显机翻腔
- [ ] 三档断点（手机/平板/桌面）截图验证布局
- [ ] 滚动一遍，所有 section 有自然的入场动效
- [ ] 所有按钮、链接的 hover/active 反馈完整
- [ ] 导航锚点跳转正常，sticky 状态正确
- [ ] Lighthouse 跑分：Performance ≥ 90、Accessibility ≥ 95、Best Practices ≥ 95、SEO ≥ 95
- [ ] 控制台无报错、无 hydration warning
- [ ] 中文字体在 macOS / Windows / iOS / Android 上均正常显示

## 九、执行节奏建议

按以下顺序推进，每步完成后预览确认再进下一步：

1. **第一步**：建立设计系统（更新 globals.css 字体、颜色变量、metadata）
2. **第二步**：改造 Navigation + Hero（这是用户第一眼看到的）
3. **第三步**：改造 LogoMarquee + Services（内容支柱）
4. **第四步**：改造 About + Portfolio
5. **第五步**：改造 Experience + Testimonials（或删除 Testimonials）
6. **第六步**：改造 Articles + Footer
7. **第七步**：统一加入滚动动效、微交互
8. **第八步**：响应式 + 无障碍 + 性能调优
9. **第九步**：跑完自检清单，交付

---

**开始执行吧。每个 section 改完后，简要汇报你的设计决策（为什么这样改）和遇到的取舍。**
