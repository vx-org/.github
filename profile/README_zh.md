<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vx-org/.github/main/profile/assets/vx-lockup-dark.svg">
    <img alt="VX — 通用开发工具管理器" src="https://raw.githubusercontent.com/vx-org/.github/main/profile/assets/vx-lockup-light.svg" width="320">
  </picture>
</p>

<p align="center">
  <strong>用你熟悉的命令，运行项目所需的精确运行时版本。</strong><br>
  面向开发者、CI 流水线与 AI Agent 的统一 Rust 入口 —— 零手动 PATH 配置、声明式 <code>vx.toml</code> 环境与 166 个 Starlark Provider。
</p>

<p align="center">
  <a href="https://vx-org.github.io/vx/zh/">中文文档</a> ·
  <a href="https://vx-org.github.io/vx/zh/guide/getting-started">快速开始</a> ·
  <a href="https://vx-org.github.io/vx/llms.txt">llms.txt</a> ·
  <a href="https://github.com/vx-org/vx">核心仓库</a> ·
  <a href="https://github.com/vx-org/vx/releases">发布版本</a> ·
  <a href="README.md">English</a>
</p>

---

# VX

在任意受支持的运行时或命令行工具前加上 `vx`。它会自动解析所需版本、按需下载并校验安装、准备隔离环境，并将你的参数原样透传给真实进程。

```console
vx node@22 --version
vx uv run python app.py
vx cargo build --release
```

## 为什么需要 VX

现代工程往往同时依赖 Node.js、Python（`uv`）、Rust、Go、CMake、FFmpeg 等多种工具链。在 Windows、macOS、Linux 上分别维护多个版本管理器、处理 `PATH` 冲突并复现团队环境，会同时拖慢人工上手与 AI 编码代理的自动执行。

VX 提供统一入口。项目所需工具统一声明在 `vx.toml`（配合 `vx.lock` 锁定精确版本），确保本地终端、GitHub Actions CI 以及 MCP / AI Agent 会话基于同一份声明运行。

- **零学习成本：** 继续使用你熟悉的命令与参数（`vx npm test`、`vx uvx ruff check .`、`vx go test ./...`）。
- **声明式项目环境：** 在 `vx.toml` 中固定工具版本，通过 `vx setup` / `vx dev` 一键初始化并进入开发环境。
- **原生适配 AI Agent 与 MCP：** 在 MCP 服务器配置中用 `vx npx` / `vx uvx` 替代直接调用，避免因缺少运行时而阻塞；内置机器可读输出（`--json`、`--output-format toon`、`--compact`）与 [`llms.txt`](https://vx-org.github.io/vx/llms.txt)。
- **声明式 Starlark Provider：** 内置 166 个以 `provider.star` 描述的工具 Provider，无需重新编译核心二进制即可扩展。

## 一起决定未来的开发方向

欢迎为你常用的项目点 Star。你的支持会帮助我们决定在哪些项目上投入更多开发时间和资源。

欢迎在对应仓库提交 Issue，反馈问题、提出新功能建议，或分享真实的开发、CI 与 Agent 工作流需求。你的反馈能帮助我们不断完善 VX 生态。

如果我们尚未支持你需要的运行时、工具或 Provider，欢迎随时[提交需求](https://github.com/vx-org/vx/issues)，告诉我们你的使用场景。

## 架构概览

```mermaid
flowchart LR
    Command["命令或 vx.toml"] --> VX["VX CLI 与解析器 (vx-org/vx)"]
    VX --> Provider["Starlark Providers (provider.star)"]
    Provider --> Mirror["上游发布 / 镜像归档 (vx-org/mirrors)"]
    Provider --> Store["校验缓存与本地存储"]
    VX -. "可选 Rez 边界" .-> Adapter["vx-rez-adapter → rez-next-runtime"]
    Store --> Env["准备完成的运行环境"]
    Adapter -.-> Env
    Env --> Process["原生进程执行"]
```

Rust 工作空间清晰划分了 CLI 分发、编排、运行时管理与 Starlark Provider 求值层。面向更大型应用与管线环境的 Rez 包分发链路建立了明确边界：各独立运行时仓库发布带 SHA-256 校验的 Rez 归档包（`vx-rez-packages`），`vx-rez-adapter` 通过 `rez-next-runtime` 复用依赖求解、变体选择与 Rex 环境激活语义，VX 负责获取、缓存与执行。实际可用性需以对应版本标签的公开 Release 及原生平台验证结果为准。

## 快速开始

安装 VX 后即可直接使用（详见[安装指南](https://vx-org.github.io/vx/zh/guide/installation)与[快速上手](https://vx-org.github.io/vx/zh/guide/getting-started)）：

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/vx-org/vx/main/install.sh | bash
```

```powershell
# Windows (PowerShell)
powershell -c "irm https://raw.githubusercontent.com/vx-org/vx/main/install.ps1 | iex"
```

在 [`vx.toml`](https://vx-org.github.io/vx/zh/config/vx-toml) 中声明项目运行时，然后一键安装并进入环境：

```console
vx setup
vx dev
```

### 面向 AI Agent 与 MCP 客户端

在 MCP 配置中将入口指向 `vx`，首次调用即可自动补齐所需运行时：

```json
{
  "mcpServers": {
    "example-server": {
      "command": "vx",
      "args": ["npx", "-y", "@example/mcp-server@latest"]
    }
  }
}
```

- 机器可读文档索引：[`https://vx-org.github.io/vx/llms.txt`](https://vx-org.github.io/vx/llms.txt) · [`llms-full.txt`](https://vx-org.github.io/vx/llms-full.txt)
- Agent 规范与技能：[`AGENTS.md`](https://github.com/vx-org/vx/blob/main/AGENTS.md) · [`skills/`](https://github.com/vx-org/vx/tree/main/skills)

## 生态仓库

| 仓库 | 职责 | 范围与状态 |
| --- | --- | --- |
| [`vx`](https://github.com/vx-org/vx) | 核心 CLI、版本解析、缓存、`vx.toml` 项目环境与 166 个 Starlark Provider | 持续发布（[中文文档](https://vx-org.github.io/vx/zh/)） |
| [`rez-next`](https://github.com/vx-org/rez-next) | 常用 Rez 包管理工作流的 Rust 实现、Python 绑定与 `rez-next-runtime` SDK | 1.0 前版本，按工作流精选兼容（[就绪说明](https://github.com/vx-org/rez-next/blob/main/docs/production-readiness.md)） |
| [`vx-rez-adapter`](https://github.com/vx-org/vx-rez-adapter) | 连接 VX 与 `rez-next-runtime` 的 Rust 适配层（求解、环境增量、直接启动进程） | 已发布 crate（[`0.1.2`](https://github.com/vx-org/vx-rez-adapter/releases)） |
| [`vx-rez-packages`](https://github.com/vx-org/vx-rez-packages) | 共享的 schema-v1 打包器、校验工具与可复用原生发布工作流 | 共享打包工具 |
| [`mirrors`](https://github.com/vx-org/mirrors) | 为 130 个 VX Provider 工具提供永久 GitHub Releases 二进制镜像归档 | 每日自动同步 |
| [`witr`](https://github.com/vx-org/witr) | 含上游来源校验与 6 平台原生配方的 `witr` Rez 运行时包 | 运行时包仓库 |
| [`python`](https://github.com/vx-org/python) | 经校验的 CPython 3.7.9 运行时资产、对应源码及原生 Rez 包定义 | 运行时包仓库 |

### 来源与打包契约

`vx-org` 下的每个运行时包仓库都必须标明上游来源与许可证、保留法律声明、声明支持平台，并随版本资产发布强制 SHA-256 校验摘要。仅存在源码定义不代表可用，须以原生平台验证和公开发布资产回读结果为准。

上游项目保留其自身所有权、许可证及支持承诺；再分发严格遵循各运行时的许可证与对应源码义务。

## 参与贡献

- CLI、Provider 或环境问题请提交至 [`vx-org/vx/issues`](https://github.com/vx-org/vx/issues)，新增 Provider 请参考 [Provider 开发文档](https://vx-org.github.io/vx/zh/guide/manifest-driven-providers)。
- 求解器、SDK、适配器、镜像或运行时包问题请提交至对应归属仓库，并附上版本号、平台、复现命令与诊断输出，切勿包含 Token 或凭据。
