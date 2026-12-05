# AnySearch Pro（Operit2 脚本包）

> 基于 AnySearch 官方公开 REST API 契约、从头实现的 Operit2 脚本包。非官方作品，按官方公开接口自行封装。

## 这是什么

一个独立的 AnySearch 客户端脚本包，覆盖官方三个 REST 端点，并提供并行批量搜索能力。四个工具全部按官方公开 API 契约实现。

| 工具 | 官方端点 | 作用 |
|---|---|---|
| `search` | `POST /v1/search` | 通用 / 垂直搜索 |
| `batch_search` | `POST /v1/search` ×N（并发） | 并行批量搜索，1-5 条，单项失败隔离 |
| `extract` | `POST /v1/extract` | 网页正文提取（Markdown） |
| `sub_domains` | `GET /v1/sub-domains` | 能力发现（列出领域/tag，不耗搜索配额） |

## 来源与依据

本包**不是凭空实现的**，全部接口契约来自 AnySearch 官方开源仓库的公开资料：

- **`anysearch-ai/anysearch-skill`** — 官方 Skill/CLI 实现。批量搜索（`batch_search`）的机制参考自其 `scripts/anysearch_cli.js`：官方 batch 并非独立端点，而是客户端并发调用 `/v1/search`，一批 1~5 条、单项失败隔离。本包据此用 `Promise.all` + 每项内部 `try/catch` 等价实现。
- **`anysearch-ai/anysearch-mcp-server`** — 官方 MCP Server。三个 REST 端点（`search` / `extract` / `sub_domains`）的路径、参数定义、返回结构（`code` / `data` / `request_id` / `results[]`）均按其公开契约对接。

官方仓库地址：
- https://github.com/anysearch-ai/anysearch-skill
- https://github.com/anysearch-ai/anysearch-mcp-server
- 官网与 API 文档：https://www.anysearch.com/

本包只按**官方公开 REST API** 重新实现，不修改、不逆向官方服务，不内置任何密钥。致谢官方团队提供公开接口与开源参考实现。

> 说明：本包与官方无任何隶属或背书关系，仅为 Operit2 生态的第三方适配实现。

## 环境

- `ANYSEARCH_API_KEY`：可选。不填走匿名访问，有速率与配额限制。在 https://www.anysearch.com/ 注册获取。
- 每日免费额度由 anysearch 官方账户决定，与本包无关。

## 包 id

`anysearch_pro`（独立包 id）。

## 文件结构

```
.
├── src/anysearch_pro.ts     # TypeScript 源码（二次开发用）
├── types/operit.d.ts        # Operit2 运行时全局 API 的最小类型声明（仅编译期）
├── dist/anysearch_pro.js    # 可直接导入的成品（CommonJS，含 METADATA）
├── package.json
├── tsconfig.json
├── LICENSE
└── README.md
```

## 安装（本地测试）

成品是单文件 JS 脚本包，直接导入：

```
package import <artifact_host_path>
package enable anysearch_pro
package list
package show anysearch_pro
package exec anysearch_pro:sub_domains {"domain":"academic","format":"markdown"}
package exec anysearch_pro:search {"query":"hello world","max_results":3}
package exec anysearch_pro:extract {"url":"https://example.com"}
package exec anysearch_pro:batch_search {"queries":["量子计算","Rust 异步"],"max_results":2}
```

## 编译（需要 Node + TypeScript）

```bash
npm install
npm run build
```

`tsconfig.json` 的 `typeRoots` 指向仓库内的 `./types`，`types/operit.d.ts` 已随仓库提供，clone 后可直接编译。类型声明仅用于编译期检查，运行时 API 由 Operit2 宿主注入，不参与打包。

> 如果只想使用，无需编译：`dist/anysearch_pro.js` 已是等价成品，直接导入即可。

## 更新记录

### v1.0.1 (2026-12-05)
- `sub_domains.domain` 改为必填并加中文友好报错，不再让空 domain 触发上游 400
- 请求层对 502/503/504 增加指数退避重试（最多 3 次，500/1000ms），网络层异常同样重试
- `extract` 遇 422 时附带可操作提示（改用 crawl4ai / 检查 URL 是否为 PDF/需登录/纯 JS 页）
- `search` 请求前剔除本地 `format` 参数，避免把输出控制字段透传给上游 API

## 许可

MIT License，作者 CH88888。详见 [LICENSE](./LICENSE)。