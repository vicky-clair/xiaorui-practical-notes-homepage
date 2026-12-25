# 小瑞实用笔记 · 官方展示主页

> **小瑞实用笔记-日记笔记小说写作一站式工具（XiaoRui Practical Notes）** 官方网站源码。  
> 基于 **Astro 5 + React 19 + Tailwind CSS v4 + TypeScript** 构建，采用暖纸墨绿编辑风视觉体系，支持 **简体中文 / English / 日本語** 三语自动识别切换、中英双语隐私政策页以及面向站长的私密流量统计看板。

---

## 核心特性

- **三语自动识别与静态预渲染（`/`、`/en/`、`/ja/`）**
  - 首次访问 `/` 时根据浏览器语言（`navigator.languages`）在首帧前自动跳转对应语种；
  - 顶栏与页脚均提供语言切换器，手动选择会持久化至 `localStorage`，并支持 `?lang=zh|en|ja` 参数与 `hreflang` SEO 标签。
- **产品实景交互展示与自动图片优化**
  - 首屏 WinUI 3 风格实景窗支持 3 套界面自由切换与高清全屏灯箱预览（含键盘方向键与移动端上一张/下一张按钮）；
  - 核心特性手风琴联动聚焦截图不同区域；所有产品实景图通过 `astro:assets` 编译为高压缩 WebP 并自带精确宽高，消除首屏布局偏移（CLS）。
- **面向转化的清晰定价与官方联系入口**
  - 统一对接 Microsoft Store 官方下载与授权开通指引（7 天免费试用 / ¥28 年付 / ¥108 早鸟终身买断）；
  - 集成小红书、B 站、微博官方链接及一键拉起本机邮箱客户端（`mailto:cmhujunrui@126.com`）与客服微信号一键复制。
- **Microsoft Store 合规隐私政策页（`/privacy`）**
  - 独立中英双语隐私声明页面，完整披露本地文件系统、剪贴板、纯内存截图、Windows Hello / DPAPI、离线 WebView2 沙箱、可选 WebDAV/NAS 同步与微软商店内购说明。
- **站长私密流量统计看板（`/admin-stats`）**
  - **无公开入口**：首页、导航栏、页脚均无任何链接指向 `/admin-stats`，并通过 `robots.txt`、`<meta name="robots" content="noindex, nofollow">` 及 `X-Robots-Tag` 禁止搜索引擎收录；
  - **口令锁定**：由 `STATS_ACCESS_KEY` 保护（`HttpOnly` HMAC Cookie 会话），未解锁时 API 返回 `401`；
  - **多周期统计**：按北京时间（UTC+8）统计每日（近 30 天）、每月（近 12 个月）、每年（近 5 年）的访问人数（UV）与浏览次数（PV），以及三语页面访问分布；
  - **隐私克制地域统计**：仅通过 Vercel 边缘头聚合成**国家 / 省份级**大致分布（如 `中国 · 广东`、`日本`），**绝不保存也不展示原始 IP 地址、城市街道或运营商**。

---

## 技术栈与目录结构

- **框架**：Astro `5.x`（混合渲染：公开页全量静态预渲染，统计页与 API 按需走 Vercel Serverless）
- **交互组件**：React `19.x`（Astro Islands 局部水合）
- **样式**：Tailwind CSS `4.x`（`@tailwindcss/vite` + CSS-first `@theme` 设计 Token，全量 WCAG AA 对比度达标）
- **图标**：`lucide-react` + 自定义官方品牌矢量图标
- **部署与存储**：`@astrojs/vercel` + Upstash Redis（Vercel Storage 免费版）

```text
├── public/
│   ├── app-icon.png                  # 应用正式图标（256×256）
│   ├── favicon.ico                   # 浏览器标签页图标
│   ├── robots.txt                    # 禁止爬虫抓取 /admin-stats 与 /api/
│   └── images/showcase-outline.png   # Open Graph 分享封面图
├── src/
│   ├── assets/images/                # 构建期自动压缩为 WebP 的三张应用实景图
│   ├── config/site.ts                # 站点全局配置（版本号、社媒链接、邮箱、微软商店地址）
│   ├── i18n/translations.ts          # 简体中文 / English / 日本語 完整三语词库
│   ├── styles/global.css             # Tailwind v4 @theme 语义 Token、焦点环与减弱动效规则
│   ├── layouts/BaseLayout.astro      # 全局 HTML 布局、SEO/hreflang、语言自动识别与轻量访问上报
│   ├── lib/
│   │   ├── analytics-store.ts        # 统计存储层（Upstash Redis REST + 本地开发 JSON 自动降级）
│   │   └── geo-names.ts              # 粗粒度国家/省份代码转中文名称（不含城市与 IP）
│   ├── components/
│   │   ├── HomePage.astro            # 三语复用的首页主容器
│   │   ├── Navbar.tsx                # 吸顶导航、ScrollSpy 高亮与语言切换器
│   │   ├── LanguageSwitcher.tsx      # 顶栏下拉 / 页脚内联三语切换组件
│   │   ├── HeroSection.astro         # 首屏标题、微软商店 CTA 与手账装饰卡
│   │   ├── HeroShowcase.tsx          # WinUI 3 风格实景演示窗 + 无障碍高清灯箱
│   │   ├── FeatureShowcase.tsx       # 4 项核心特性手风琴 + 局部聚焦预览
│   │   ├── OfflinePrivacyBand.astro  # 深墨绿本地加密与 NAS 同步专区
│   │   ├── PricingSection.tsx        # 三栏定价卡 + 购买/试用弹窗（含 3 步指引与邮箱/微信联系）
│   │   ├── FaqSection.tsx            # 常见问题手风琴 + 左侧官方联系栏
│   │   ├── BottomCta.astro           # 底部四格官方社媒与发邮件联系卡
│   │   ├── Footer.astro              # 简洁三栏页脚与语言切换
│   │   ├── SocialIcons.tsx           # 应用图标与小红书/微博/B站矢量图标
│   │   └── StatsDashboard.tsx        # 站长私密统计看板（口令解锁、日/月/年图表与地域分布）
│   └── pages/
│       ├── index.astro               # 中文首页（/，开启浏览器语言自动识别）
│       ├── en/index.astro            # 英文首页（/en/）
│       ├── ja/index.astro            # 日文首页（/ja/）
│       ├── privacy.astro             # 中英双语隐私政策页（/privacy）
│       ├── admin-stats.astro         # 站长私密统计页（/admin-stats，不对外链接）
│       └── api/
│           ├── visit.ts              # POST /api/visit 访客上报接口（自动过滤爬虫）
│           └── stats.ts              # GET/POST/DELETE /api/stats 口令认证与统计查询接口
├── .env.example                      # 环境变量配置模板
├── astro.config.mjs                  # Astro 混合模式 + Vercel 适配器配置
└── package.json
```

---

## 本地开发与构建

环境要求：**Node.js 20+**（推荐 Node.js 22 LTS，与 Vercel Serverless 运行时保持一致）。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器（默认 http://localhost:4321）
npm run dev

# 3. TypeScript 类型检查
npx tsc --noEmit

# 4. 生产构建（输出至 dist/ 与 .vercel/output/）
npm run build
```

本地测试私密统计页：
1. 先打开 `http://localhost:4321/`（或 `/en/`、`/ja/`）触发一次本地访问记录（自动写入 `.astro/dev-analytics.json`，已加入 `.gitignore`）。
2. 访问 `http://localhost:4321/admin-stats`，输入本地默认测试口令 **`xiaorui-dev`** 即可预览完整统计看板。

---

## 自定义配置指南

1. **修改外部链接、版本号、邮箱与微信号**
   - 编辑 `src/config/site.ts`，统一维护 Microsoft Store 链接、小红书/B 站/微博主页、作者邮箱（`cmhujunrui@126.com`）与客服微信号。
2. **修改页面文案或价格描述（中 / 英 / 日）**
   - 编辑 `src/i18n/translations.ts`，所有界面标题、定价文案、FAQ、弹窗说明与 `mailto:` 邮件默认主题均按 `zh` / `en` / `ja` 集中管理。
3. **更换软件截图或应用图标**
   - 应用实景图：替换 `src/assets/images/showcase-*.png`（同时如需更新分享封面，可同步替换 `public/images/showcase-outline.png`）；
   - 应用图标：替换 `public/app-icon.png` 与 `public/favicon.ico`。

---

## Vercel 部署与私密统计配置

本项目可直接连接 GitHub 仓库在 Vercel 自动部署（Framework 选择 `Astro` 即可）。若需启用 `/admin-stats` 线上持久化统计，按以下步骤操作一次即可：

### 1. 绑定免费 Upstash Redis
1. 进入 Vercel 项目 → **`Storage`** → **`Create Database`** → 选择 **`Upstash for Redis`**。
2. **Primary Region** 建议选 `Singapore` 或 `Tokyo`；**Plan** 选择 **`Free`（免费版，\$0/月）**；`Eviction`、`Prod Pack`、`Auto Upgrade` 全部保持关闭。
3. 创建完成后点击 **`Connect Project`** 关联当前项目，保持默认环境变量前缀即可（代码同时兼容 `KV_REST_API_*` 与 `UPSTASH_REDIS_REST_*`）。

### 2. 配置私密访问口令
1. 进入 Vercel 项目 → **`Settings`** → **`Environment Variables`**。
2. 新增一条类型为 **Secret（秘密）** 的环境变量：
   - **Key**：`STATS_ACCESS_KEY`
   - **Value**：自定义强密码（仅站长本人保存）
   - **Environments**：勾选 `Production`（可按需勾选 `Preview`）
3. 点击 **Save** 保存。

### 3. 重新部署生效
1. 进入 **`Deployments`**，找到最新一条部署，点击右侧 **`...`** → **`Redeploy`**。
2. 状态变为 **Ready** 后，先访问一次公开首页，再打开 `https://<你的域名>/admin-stats` 输入口令即可查看统计；顶部显示绿标 **「Redis 持久化已连接」** 即代表线上统计正常运行。

---

## 注意事项与常见问题

- **关于 `npm warn` 提示**：Vercel 构建日志中若出现 `tsconfck`、`glob` 或 `cache-dir` 提示，均属于上游构建工具链的普通警告，不会打包进前端页面，也不影响线上安全与运行。
- **统计页面的隐私边界**：`/api/visit` 不写任何追踪 Cookie，不存储原始 IP，也不解析城市/街道/运营商，仅在内存中通过加盐 SHA-256 哈希完成日/月/年 UV 去重，并汇总国家/省份级粗粒度地域。
- **图标更新后的浏览器缓存**：更换 `favicon.ico` 后如浏览器标签仍显示旧图标，请使用 `Ctrl + F5` 强制刷新清除缓存。
- **不要提交 `.env` 文件**：`.env` 与 `.env.*` 已在 `.gitignore` 中排除，切勿将真实口令或 Redis Token 写入代码仓库。
