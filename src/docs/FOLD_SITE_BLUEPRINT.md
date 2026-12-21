# FOLD. — 网站完整复刻蓝图（Agent 可拆分版）

> 用途：把这份文档交给 Agent，就能从零复刻 FOLD. 手工烘焙店网站。也可以作为建站 SOP / Skill 的母版，持续拆分和优化。
> 结构：每个 `## 模块` 都能单独作为一个任务交给 Agent。每个模块都写了 **目标 / 规格 / 实现要点 / 验收标准 / 禁止事项**。
> 版本基线：项目 v77（Phase 05A 之后）。

---

## 0. 使用方式（给 Agent 的总指令）

1. 按 **模块编号顺序** 执行：先做 M1 地基，再做 M2 全局组件，然后是页面，最后是动画和功能。
2. 每完成一个模块都要跑一次构建，并对照该模块的验收清单逐项输出 PASS / FAIL / UNVERIFIED。
3. **区分“代码检查”和“浏览器实测”**。没有在浏览器里看过的动画手感、滚动手感，一律标 UNVERIFIED。
4. 动画规则：只改 `transform` / `opacity`；动画进行中不要逐帧 `setState`；每个 GSAP 实例都用 `gsap.matchMedia()` 或 `gsap.context()` 包起来，并在 cleanup 里 `revert()`。
5. 所有动画都要支持 `prefers-reduced-motion: reduce`，此时直接显示静态的最终画面。
6. 已经确认过的模块要加 **保护清单**，后续任务不能顺手改动。

---

## M1. 品牌与设计系统（地基）

### 1.1 品牌定位
- 品牌名：**FOLD.**（句点是 Logo 的一部分）
- 定位：当代手工烘焙店，主打手工开酥可颂和天然酵种面包。**只支持到店自取，不做线上支付。**
- Slogan：*An Art in Every Layer.* / *Made in layers.*
- 气质：电影感 + 杂志排版 + 克制的高级感。整体以黑和象牙白为主，**不用蓝色和紫色，不用阴影，不用圆角**（按钮和图片框都是直角）。

### 1.2 色板（`.fold-home` 下的 CSS 变量，所有页面根节点都套 `.fold-home`）
| 名称 | 值 | 用途 |
|---|---|---|
| ivory | `#F5F1EB` | 浅色区块底色、深色区块上的文字 |
| ink | `#171515` | 正文文字、深色区块底色、主按钮 |
| stage | `#0F0E0E` | Hero 黑色舞台、图片占位底色 |
| grey | `#8A8580` | 标签、辅助文字 |
| 正文灰 | `#5d5853` / `#45403c` | 段落文字 |
| 图片占位 | `#ebe5dc` / `#e4e0da` | 图片加载前的底色 |
| footer | `#EDE7DE` | 页脚底色（浅暖色，不能用黑色） |
| 浅色分割线 | `rgba(23,21,21,0.14)` | |
| 深色分割线 | `rgba(245,241,235,0.12~0.16)` | |

### 1.3 字体
- 标题：**Bodoni Moda**（`.fold-serif`，`letter-spacing:-0.02em`，开启 optical sizing）。大标题全部大写，常配斜体词，例如 `made in <i>layers.</i>`
- 正文：**Inter Tight** 400 / 500 / 600
- 在 `src/index.css` 最顶部引入（必须写在 `@tailwind` 之前）：
```css
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter+Tight:wght@400;500;600&display=swap');
```

### 1.4 通用工具类（写在 `home.css`，所有页面都 import）
```css
.fold-shell { width:100%; max-width:1440px; margin-inline:auto; padding-inline:24px; } /* md:40px xl(1280):64px */
.fold-label { font-size:11px; letter-spacing:.18em; text-transform:uppercase; font-weight:500; }
.fold-link  { 下划线 1px，hover 时从左往右收起：background-size 100% → 0 }
.fold-img-hover { transition: transform .9s cubic-bezier(.2,.7,.2,1); } .group:hover → scale(1.025)
.fold-home a:focus-visible, button:focus-visible { outline:1px solid currentColor; outline-offset:4px; }
```

### 1.5 全局 CSS（`src/index.css`）
- `html { scrollbar-gutter: stable; }`：永久保留滚动条位置，打开抽屉锁滚动时页面宽度不会跳。
- 页面切换淡入（View Transition），见 M3。

### 1.6 排版节奏
- 区块上下间距：`py-24 md:py-40`（大区块），`py-20 md:py-32`（中区块）
- 12 列网格：`grid-cols-1 md:grid-cols-12 gap-x-6`，左右错位排版（7 + 4 列，偏移 `col-start-9`）
- 编号标签：`01 02 03`，放在 `grid-cols-[32px_minmax(0,1fr)_auto]` 的第一列

**验收：** 字体正确加载；没有出现蓝色、紫色或阴影；四个断点下 `.fold-shell` 的左右边距都正确。

---

## M2. 技术栈与工程结构

- Vite + React 19 + TypeScript + Tailwind 3.4 + react-router-dom 7 + **gsap 3.13（含 ScrollTrigger）**
- 图标：Remix Icon CDN
- 不需要后端。表单用平台的原生表单接口，购物袋存在 `sessionStorage`

```
src/
  config/cdn.ts            # cdn(url)：统一包装图片地址
  config/forms.ts          # PICKUP_FORM_URL（唯一的表单地址来源）
  hooks/usePickupBag.tsx   # 购物袋 Context
  components/feature/
    SiteNav.tsx            # 内页导航 + Bag 按钮 + 抽屉
    RouteTransition.tsx    # 页面切换淡入
    PhotoMotion.tsx        # 图片入场 + 内部视差
  mocks/home.ts            # 首页文案 / 图片 / 面包屑飞行参数
  mocks/products.ts        # 8 个商品
  pages/home|collection|product|story|visit/
```

### 路由（`src/router/config.tsx`）
| 路径 | 页面 | 别名 |
|---|---|---|
| `/` | Home | |
| `/collection` | Collection | `/services` |
| `/product/:slug` | Product Detail | |
| `/story` | Our Story | `/about` |
| `/visit` | Visit & Pickup | `/contact` |
| `*` | NotFound | |

每个页面在 `useEffect` 里设置 `document.title` 和 meta description，并执行 `window.scrollTo(0,0)`。

---

## M3. 全局页面切换（RouteTransition）

**目标：** 页面之间柔和地淡入淡出，过程中不露出白底，也不闪烁。

**实现要点：**
- 包在 `<BrowserRouter>` 里面，组件里维护一个比真实路由“慢一拍”的 `display` location，再通过 `UNSAFE_LocationContext` 提供给子路由。
- 当 `location.key` 变化且 pathname 不同时，调用 `document.startViewTransition(() => flushSync(() => setDisplay(next)))`。
- 以下情况不做过渡、直接切换：同一页面内变化（筛选、#锚点）、开启了减少动画、浏览器不支持 View Transition。
- 新的过渡开始前，对还在进行的旧过渡调用 `skipTransition()`。
- 切换完成后把焦点移到 `<main>`，使用 `focus({preventScroll:true})`。
- CSS：旧快照保持完全不透明，新快照在它上面淡入，用 `0.55s cubic-bezier(.33,0,.2,1)`；手机上用 0.45s；减少动画模式下关闭。

**禁止：** 自己写全屏遮罩；把页面设成透明。

---

## M4. 导航

### 4.1 首页导航（HomeNav）
- 浮在黑色 Hero 上，透明背景、象牙白文字。滚过 Hero 之后变成固定的浅色背景。

### 4.2 内页导航（SiteNav）
- `fixed`，高度 `h-16 md:h-20`。左侧是 FOLD. 衬线 Logo（固定宽 180px，用来保证中间链接居中），中间是 Collection / Our Story / Visit，右侧是 `Bag (n)` 和描边按钮 `Pickup request`。
- **深色 / 浅色自动切换：** 页面上带 `[data-nav-dark]` 的开场区块在导航下方时用深色（`#171515`），滚过之后变成象牙白。首帧在 `useLayoutEffect` 里同步算好颜色，并且首帧不加颜色过渡，避免切换页面时闪一下。
- 手机端：汉堡按钮展开整列衬线大字菜单。
- 切换路由时自动关闭购物袋抽屉。

---

## M5. 首页 Hero（最核心、最复杂的模块）

### 5.1 视觉结构（从底到顶）
1. 黑色舞台 `#0F0E0E`，`min-h-[100svh]`，`overflow-hidden`
2. 昏暗的烘焙房场景图 + 径向和线性渐变暗角（`.fold-hero-scene-shade`）
3. 第一行大字 `AN ART`（z-0，在可颂后面）
4. 可颂产品层（z-10）：接触阴影 → 下落容器 → 暗色光晕（halo）→ 可颂 PNG（`object-contain`）→ 暖色呼吸光（glow）→ 热气（vapor）
5. 面包屑粒子层（z-25）
6. 第二行 `IN EVERY`：空心描边、斜体、右对齐（z-20，在可颂前面）
7. 第三行 `LAYER.`（z-20）
8. 底部栏：标签 `Hand-laminated · Baked at dawn` + `Our Craft` 链接 + 象牙白主按钮 `Explore Collection`

- 大字：`clamp(64px, 11.2vw, 168px)`，`line-height:.86`，`letter-spacing:-.035em`，大写，不换行；手机上是 `clamp(48px,14vw,96px)`
- 可颂盒子尺寸：`w-[150vw] h-[112vw]` / `md:w-[80vw] md:h-[60vw] md:left-[57%]` / `xl:w-[1100px] xl:h-[820px]`，绝对定位居中
- 真正的 `<h1>` 用 sr-only：*FOLD. — An art in every layer. Artisan bakery, made in layers.*

### 5.2 动画时间线（全部在可颂图片加载完成后才开始）
| 时间 | 事件 |
|---|---|
| 0 | `data-hero-ready="true"`（由图片 `load` 事件或 `complete` 判断触发） |
| 0.3s | CSS `fold-drop` 开始，时长 1.6s，`linear` 加逐段 timing function |
| 0.3 + 0.832s | **着地**（关键帧 52%）→ 面包屑炸开（GSAP） |
| 着地 + 0.818s | 完全停稳 → 三行大字依次滑入（每行间隔 0.14s，`expo.out`，1s；第 1、3 行从左边进，第 2 行从右边进） |
| 停稳 + 0.4s | 热气和暖光启动 |

**fold-drop 关键帧（无反弹版，这是已确认的版本）：**
```css
0%   { transform: translate3d(0,-120vh,0) rotate(-24deg); animation-timing-function: cubic-bezier(.5,0,1,.6); } /* 加速下落 */
52%  { transform: translate3d(0,0,0) rotate(2deg);        animation-timing-function: cubic-bezier(.2,.7,.3,1); } /* 着地 */
57%  { transform: translate3d(0,0,0) rotate(.8deg) scale(1.018,.982); animation-timing-function: cubic-bezier(.33,0,.2,1); } /* 几乎看不出的压缩 */
100% { transform: translate3d(0,0,0) rotate(0) scale(1); }
```
- `transform-origin: 50% 85%`，加 `will-change: transform`
- 接触阴影 `fold-shadow` 用同样的时长和延迟：0% 时 `opacity 0, scale .4`；52% 时 `opacity 1, scale 1.04`；100% 时 `opacity .9, scale 1`

### 5.3 面包屑粒子（GSAP）
- 粒子是 `heroCrumbSprites`（几张碎屑贴图）和 `heroCrumbFlights`（每颗的参数：角度 `a`、距离 `dist`、上抛 `up`、下落 `fall`、寿命 `t`、延迟 `d`、旋转 `r`、宽度 `w`、贴图 `s`、手机端是否显示 `m`）
- **和 CSS 动画时钟对齐：** 读取 `drop.getAnimations()[0].currentTime`，算出 `wait = 0.3 + 0.832 - elapsed`，这样即使 effect 晚执行，着地时间也对得上
- 起点在可颂轮廓椭圆上：`RIM = {cx:.5, cy:.53, rx:.36, ry:.27}`
- 每颗的运动：先瞬间出现（scale .2 → 1.15 → 1），水平方向 `power2.out`，垂直方向先 `power3.out` 上抛，再 `power2.in` 落下，最后 14% 的时间淡出
- 缩放系数 `k = clamp(layerWidth/1100, .45, 1.1)`；扩散倍数桌面 1.5、手机 .75
- 时间线结束后卸载整个粒子层（`setCrumbsLive(false)`）
- 粒子加滤镜 `brightness(1.35) saturate(1.2) contrast(1.1)`，让它在黑底上看得清楚

### 5.4 热气（Vapor）
- 一个蒙版区域（`--vapor-mask`，形状是可颂上半部的轮廓）里面放两层无缝噪点贴图（420px / 300px，第二层水平镜像），分别以 7.4s 和 5.6s 的速度循环向上滚动
- 外层再叠加左右飘动（8.6s / 6.3s，alternate）和呼吸式透明度变化
- `mix-blend-mode: screen`，入场时 2.4s 从下往上升起并淡入到 `opacity .45`（手机上到 .32，并去掉第二层）
- 蒙版和噪点图片全部预加载完成后才挂载；Hero 离开视口时用 IntersectionObserver 暂停（`data-steam="paused"`）
- 减少动画模式下不显示

### 5.5 必须遵守的约束（Phase 05A 的结论）
- ❌ 不要用 bounce / elastic / yoyo 这类有回弹的效果；着地后可颂不能再往上移
- ❌ **可颂不能跟着页面滚动产生额外移动**（滚动视差已经删除）
- ❌ Hero 里不能有 snap、`scrollTo`、拦截滚轮、锁滚动的代码
- ✅ 减少动画模式：直接显示停稳后的画面，大字立刻显示，不播放面包屑

**验收：** 刷新 5 次，每次都是加速落下、稳稳着地、碎屑在着地那一刻炸开，然后大字滑入。滚动完全由用户控制。1440 / 1280 / 768 / 390 / 375 五个宽度下都没有横向滚动条。

---

## M6. 首页其余区块（按页面顺序）

### 6.1 Collection 精选（浅色）
- 不对称三图布局：A 图 `col-span-7` 4:5；右侧 `col-span-4 col-start-9` 放标题 *A short list, baked to one standard.* + 链接 + B 图 4:5；C 图 `col-span-10 col-start-3` 16:9
- 图片说明：编号 / 衬线商品名 / 价格 / 简短描述
- 每张图都用 `PhotoMotion` 包起来（见 M9）

### 6.2 Signature Menu（深色，左侧图片吸顶并有视差）
- 两栏布局：左侧图片框 `lg:sticky lg:top-[104px]`，高度 `min(100vh-160px, 900px)`，里面的图片高 125%
- 一个 scrub 的 ScrollTrigger（`scrub: 0.15`）把内部图片从顶部移动到底部，范围从栏目顶部开始到栏目底部结束
- 右侧：标题 *On the counter, until it's gone.* + 4 个编号菜单项（名称 / 描述 / 元信息 / 价格）+ 过敏原提示
- 只在桌面端开启；手机和减少动画模式下是静态图片

### 6.3 Baked Daily 时间线（浅色，固定在屏幕上，5 个节点）
- 标题 *A MORNING, made in layers.*
- 桌面端：舞台固定 3 个屏幕高度的滚动距离，`scrub: 1`，**吸附到节点标签**（`snapTo: 'labels'`，0.8–1.6s，`sine.inOut`，directional）。全站只有这里有吸附。
- 一个小面包沿着轨道依次跳到 5 个节点（05:00 → 15:00）：每段水平方向 `sine.inOut`，垂直方向抛起 130px（先 `power2.out` 后 `power2.in`），每段翻转 360°，落地时轻微压扁（scaleY .95 → 1）
- 面包的状态图会按 *完整 → 一半 → 碎屑* 切换，**只在落地之后切换**
- 进度条用 `scaleX` 增长；节点有 `data-active` / `data-past` 两种状态（实心圆点 + 外圈）
- 手机端和减少动画模式下改成静态列表（`TimelineList`）

### 6.4 Craft 工艺（深色）
- 标题 *CRAFTED with patience.*，两张错位的图片（5 列 4:5 下移 / 7 列 6:7），各自带编号章节说明
- **“窗口看固定背景”效果：** 图片设为 `position:fixed; height:100vh`，外框用 `clip-path: inset(0)` 当作窗口。滚动时完全不跑 JS，只在 resize 和 refresh 时重新计算左边距和宽度
- 结尾大图从页面内容宽度展开到整个视口宽度：`clipPath: inset(8% side 8% side)` → `inset(0)`，scrub
- 只在桌面和平板端开启

### 6.5 Visit & Footer
- Visit 区：5:6 大图 + *Come to the counter.* + 营业时间网格（2 列）+ 地址 + “示例信息”说明 + 主按钮 `Request a pickup`
- Footer：底色 `#EDE7DE`，导航链接，*Pickup only · no online payment*，再加一个超大的 `FOLD.` 衬线字（`33vw`，往下溢出被裁掉）作为视觉收尾
- 这个组件所有页面共用；Story 页传 `showVisit={false}`

---

## M7. 内页

### 7.1 Collection `/collection`
- `CollectionOpening`（深色开场，带 `data-nav-dark`）→ `CategoryFilter`（All / Croissants / Pastries / Bread / Seasonal，每个分类带数量）→ `CollectionGrid`（用 `key={active}` 让筛选切换时重新播放入场动画）→ Footer

### 7.2 Product `/product/:slug`
- 返回链接 → `ProductGallery`（3 张图）→ `ProductInfo`（名称、价格、描述、配料、过敏原、数量选择 1–24、*Add to bag*）→ *Also from the oven* 三张推荐卡片 → Footer
- 加入购物袋后：数量重置为 1，并自动打开抽屉
- slug 不存在时显示 *We couldn't find that bake.*

### 7.3 Story `/story`
- `StoryHero` → `Philosophy` → `Process`（The fold / The rest / The bake）→ `Shared` → Footer（不显示 Visit 区）

### 7.4 Visit `/visit`
- `VisitHero` → `VisitDetails`（营业时间、地址、地图）→ `PickupRequest`（`#pickup` 锚点）

---

## M8. 业务功能

### 8.1 购物袋（Pickup Bag）
- Context：`items[{productSlug, quantity}]`，派生出 `lines`、`totalQuantity`、`subtotal`，还有 `bagOpen`
- 存在 `sessionStorage` 的 `fold-pickup-bag-v1` 里，读取时用 `sanitize` 清理：去掉不存在的 slug、合并重复项、数量限制在 1–24
- **不保存任何顾客个人信息**

### 8.2 购物袋抽屉
- 右侧白色抽屉，宽 `sm:w-[460px]`，滑入用 `500ms cubic-bezier(.2,.7,.2,1)`，遮罩是 `rgba(23,21,21,.35)`
- 打开时：设置 `body.overflow = hidden`，焦点移到关闭按钮，按 Esc 关闭；关闭时 `tabIndex=-1`
- 每行内容：64px 缩略图、名称、单价、数量选择、Remove、小计
- 底部：预估小计；两个按钮 *Continue browsing* / *Review pickup →*（购物袋为空时禁用）
- 空状态：*Your bag is empty.* + 去逛逛的链接

### 8.3 自取预约表单（PickupRequest）
- 字段：取货日期（最早明天，周一不营业）、姓名、邮箱或电话（至少填一个）、备注（≤500 字）
- 两步流程：先 **Review** 在本地校验 → 右侧 `RequestSummary` 吸顶面板 → 点 **Send** 才真正提交
- 提交格式 `application/x-www-form-urlencoded`，字段有：`items_summary`、`items_json`、`item_count`、`total_quantity`、`preferred_date`、`name`、`email`、`phone`、`notes`、`price_note`
- 响应处理：先 `response.text()` 再解析 JSON。只有 `response.ok` 且 `code === 'OK'` 且内容里不含 spam 才算成功；其他情况都把服务器返回的信息显示出来，并保留用户填写的内容
- 成功后清空购物袋；Review 之后如果购物袋有改动，Review 状态失效
- 表单要加 `data-readdy-form`，接收地址统一来自 `config/forms.ts`
- ⚠️ 待补：防垃圾提交的隐藏字段（honeypot）。按 SOP，必须加一个 `website_alt` 文本框，用 CSS 隐藏，并设置 `tabIndex=-1`、`autoComplete=off`、`readOnly`、`aria-hidden`

---

## M9. 图片入场组件（PhotoMotion）

- 两层结构：外层负责视差（y 位移 + 放大补边），内层负责入场（scale / y / opacity），最里面是图片（图片自己负责 hover 放大）。**同一个元素的 `transform` 只能由一处控制。**
- 入场：`scale 1.055 → 1`、`y 24 → 0`、`opacity .92 → 1`，`power3.out`，1.15s，视口顶部到达 90% 时触发，`once: true`，完成后 `clearProps`
- 视差：只在桌面（幅度 1）和平板（0.6）开启，手机关闭。`scrub: true`，放大比例 = `1 + (travel*2+6)/高度`，保证移动时不露边
- 外面的图片框必须 `overflow-hidden` 并且有固定比例

---

## M10. 图片资源

- 所有图片都是 WebP，地址写在 `mocks/*.ts` 里，使用时一律经过 `cdn()` 包装
- 首页：`heroImage`（透明底可颂）、场景背景图、`heroCrumbSprites`、`heroVapor.mask` / `noise[2]`、`menuImage`、`craftImages.{hands,lamination,finished}`、`visitImage`、`timelineStates`（完整 / 一半 / 碎屑三张抠图）
- 商品：8 个，每个 1 张封面 + 3 张图库
- 复刻时如果没有原图，按下面的方向重新生成：
  - Hero 可颂：*a single golden laminated croissant, isolated, transparent background, dramatic warm side light, studio product photo*
  - 商品图：统一暖灰色无缝背景，柔和的侧逆光，杂志风格静物摄影
  - 工艺图：手工开酥的特写、面团层次的微距，暗调电影感

### 商品清单（mocks/products.ts）
| slug | 名称 | 分类 | 价格 |
|---|---|---|---|
| classic-croissant | Classic Croissant | Croissants | 5.50 |
| pain-au-chocolat | Pain au Chocolat | Croissants | 6.00 |
| country-sourdough | Country Sourdough | Bread | 9.00 |
| kouign-amann | Kouign-Amann | Pastries | 6.50 |
| almond-croissant | Almond Croissant | Croissants | 7.00 |
| seeded-rye | Seeded Rye | Bread | 10.50 |
| cardamom-bun | Cardamom Bun | Pastries | 5.75 |
| fig-frangipane-tart | Fig & Frangipane Tart | Seasonal | 8.50 |

每个商品字段：`id, slug, name, category, note, description, ingredients, allergens, price, coverImage, galleryImages[3]`

---

## M11. SEO 与无障碍
- 首页 title：`FOLD. — Artisan Bakery, Made in Layers`；每个内页用 `{页面} — FOLD. Artisan Bakery`
- 每页只有一个 h1（Hero 的 h1 是 sr-only），区块用 `aria-labelledby`
- 页面开头有跳到正文的链接（Skip to content）；图片都有 alt 和 title
- 所有按钮加 `whitespace-nowrap cursor-pointer`；触控区域至少 44px（`h-11`）

---

## M12. 踩坑记录（写进 SOP / Skill 的经验）

| # | 问题 | 原因 | 正确做法 |
|---|---|---|---|
| 1 | 打开抽屉时页面宽度跳一下 | 锁滚动后滚动条消失 | `html{scrollbar-gutter:stable}` |
| 2 | 可颂落地像 PPT 动画 | 多次逐渐衰减的反弹 + 8–10% 的明显变形 | 加速下落 → 一次着地 → 不到 2% 的压缩后慢慢恢复 |
| 3 | 滚动时感觉页面在自己往下走 | Hero 物体跟着滚动做视差 | 首屏主视觉不要跟滚动联动 |
| 4 | 碎屑炸开的时间和着地对不上 | JS 定时器和 CSS 动画用的不是同一个时钟 | 读取 `getAnimations()[0].currentTime` 来对齐 |
| 5 | 动画开始时图片还没出来 | 图片还没加载完就开始播放 | 设置 `data-hero-ready` 开关，图片加载完才开始 |
| 6 | 切换页面时闪白 | 自己写的淡出把页面变透明了 | 用 View Transition，旧画面保持不透明，新画面盖在上面淡入 |
| 7 | 导航栏颜色在切换页面的第一帧闪一下 | 用 `useEffect` 算颜色，晚了一帧 | 用 `useLayoutEffect` 同步计算，首帧不加颜色过渡 |
| 8 | 视差移动时露出图片边缘 | 图片尺寸刚好等于外框 | 按移动距离算出放大比例来补边 |
| 9 | 多个 ScrollTrigger 位置算错 | 图片或字体加载后高度变了 | 在图片 load 和 `document.fonts.ready` 后执行 `ScrollTrigger.refresh()` |
| 10 | 吸附效果让人觉得失控 | snap 时间太短，或者没加 directional | 只在需要分段讲述的区块用，并加 `directional` 和延迟 |

---

## M13. 每个阶段结束后的交付报告模板
```
A. 根本原因（问题是什么 / 有没有性能问题）
B. 改动（具体文件、缓动和时间线参数、删掉了哪些行为）
C. 保护（列出确认没改的模块）
D. 验证（每项标 PASS / FAIL / UNVERIFIED，浏览器实测和代码检查分开写，附上构建结果）
STOP：不要顺手修改范围外的内容
```