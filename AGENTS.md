# 本地验证

- 使用 Node.js 24 和锁文件执行 `npm ci`。使用 `npm run build` 生成静态产物，确认 Next.js 完成静态导出并检查 `out/`，当前构建脚本末尾的 `true` 会掩盖前序命令失败。
- TypeScript 使用 `node node_modules/typescript/bin/tsc --noEmit --incremental false` 检查。`npm run lint` 依赖 ESLint 配置，当前基线尚未配置。
- 修改站点地图时，用 `xmllint --noout public/sitemap.xml` 检查 XML，并用 `xmllint --format public/sitemap.xml | cmp - public/sitemap.xml` 检查格式。Python 测试文件使用 `ruff check tests` 和 `ruff format --check tests` 验证。
- 使用 Python 3 标准库运行 `python3 -B -m unittest discover -s tests -v`。集成测试依赖 `out/`，以 `https://unit.toolconv.com` 为规范域名验证静态产物和本地 HTTP 响应。
