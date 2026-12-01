# 修复站点地图 404

- [x] 通过 Vercel 正式域名别名、生产目标、CLI 部署元数据以及上传归档核验来源。Git 基线为 `Desge/unit-converters` 的 `main` 提交 `98eec4619a9673fa98bf308c94c2fae957308f40`，部署 `dpl_4XAXga2KgxkBChB8Y5CwN8jdKDBR` 包含未提交更改。生产日志和 HTTP 响应均表明已有三个分片，缺少 `robots.txt` 指定的根路径。
- [x] 在独立工作区恢复上传归档中的应用文件并复现现有行为。基线提交 `e26ec9d` 保留 Git 历史，未纳入归档中的嵌套工作区。Node.js 24 和 Next.js 14.2.35 静态构建生成三个分片，条目分别为 72、4200、180。
- [x] 使用 `public/sitemap.xml` 补齐根索引。沿用 Next.js 现有分片、页面索引规则和跨域规范链接。新增的集成测试修复前复现 HTTP 404。
- [x] 构建静态产物，按 `robots.txt` 验证索引和分片的 HTTP 200、XML、页面 canonical 与 `noindex`。三个分片的 4,452 个网址与语言替代链接均与生产一致。单元和集成测试、TypeScript、XML 及 Ruff 检查通过，基线缺少 ESLint 配置。修复按独立提交审阅。
