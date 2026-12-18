# 项目索引

## 技术治理

- 应用使用 Next.js App Router 和静态导出。`next build` 生成的站点文件位于 `out/`，Vercel 按 Next.js 项目处理构建产物。
- 页面是否可索引以页面元数据及 `src/lib/index-policy.ts` 为准。修改站点地图时复用这些规则，并验证静态导出的规范链接和索引指令。
- `public/sitemap.xml` 是 `robots.txt` 指向的索引。`src/app/sitemap.ts` 负责导出分片，分片路径变化时需要同步更新索引，集成测试会比较索引和实际导出的分片集合。
- 站内 `next/link` 统一通过 `src/components/AppLink.tsx` 封装（默认 `prefetch={false}`），禁止在页面或组件中直接引用 `next/link`，避免视口自动预取产生大量 Vercel CDN 请求；`tests/test_cdn_opt.py` 会自动校验该约束与 `robots.txt` / 静态缓存头策略。
- Cloudflare Pages 静态产物约束：`out/` 总文件数须严格小于 20,000，`public/og/` 仅保留运行时 `.png`（不保留未引用 `.svg` 源文件，且 `npm run build` 不再自动生成 `.svg`）；`public/_routes.json` 仅将根路径 `/` 路由至 `public/_worker.js`（12 语言与 `toolconv_lang` Cookie 重定向），其余静态路径直走 `public/_headers` 零 Worker 计费，由 `tests/test_cloudflare_pages.py` 校验。
- Vercel CLI 可以上传带本地改动的源码。核对某个 Git 提交是否可作为发布基线时，应同时确认部署元数据、归档和运行行为。
- 首页友链仅保留在线站点 `pdf`、`audio`，已下线的 `image`/`video` 等 toolconv 子域不得在源码中引用；`tests/test_cdn_opt.py` 会校验源码与导出首页均无残留死链。

## 已归档任务文档

- `workflow/done/261201-fix-sitemap.md` 用于追溯生产源码基线、站点地图 404 和回归验证。
