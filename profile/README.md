<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vx-org/.github/main/profile/assets/vx-lockup-dark.svg">
    <img alt="VX — Universal Development Tool Manager" src="https://raw.githubusercontent.com/vx-org/.github/main/profile/assets/vx-lockup-light.svg" width="320">
  </picture>
</p>

<p align="center">
  <strong>Run the commands you know, with the runtime versions your project needs.</strong><br>
  One transparent Rust CLI for developers, CI pipelines, and AI agents — zero manual PATH setup, declarative <code>vx.toml</code> environments, and 166 Starlark-defined Providers.
</p>

<p align="center">
  <a href="https://vx-org.github.io/vx/">Documentation</a> ·
  <a href="https://vx-org.github.io/vx/guide/getting-started">Quick Start</a> ·
  <a href="https://vx-org.github.io/vx/llms.txt">llms.txt</a> ·
  <a href="https://github.com/vx-org/vx">Core Repo</a> ·
  <a href="https://github.com/vx-org/vx/releases">Releases</a> ·
  <a href="README_zh.md">简体中文</a>
</p>

---

# VX

Prefix any supported runtime or tool command with `vx`. It resolves the requested version, installs and verifies it on demand, prepares an isolated environment, and forwards your arguments unchanged.

```console
vx node@22 --version
vx uv run python app.py
vx cargo build --release
```

## Why VX exists

Modern projects rarely depend on one language runtime. Teams and AI coding agents regularly juggle Node.js, Python (`uv`), Rust, Go, CMake, FFmpeg, and CLI utilities across Windows, macOS, and Linux. Installing each runtime with a separate version manager, keeping `PATH` consistent, and reproducing a teammate's setup slows down both human onboarding and autonomous agent execution.

VX provides one entry point. Project requirements live in `vx.toml` (and reproducible pins in `vx.lock`), so local shells, GitHub Actions CI, and MCP/AI agent sessions run from the exact same declaration.

- **Zero learning curve:** keep the commands and flags you already know (`vx npm test`, `vx uvx ruff check .`, `vx go test ./...`).
- **Declarative project environments:** pin tool versions in `vx.toml` and run `vx setup` / `vx dev`.
- **AI-agent & MCP ready:** replace `npx` or `uvx` with `vx npx` / `vx uvx` in MCP server configs so agents never stall on missing runtimes; machine-readable outputs (`--json`, `--output-format toon`, `--compact`) and [`llms.txt`](https://vx-org.github.io/vx/llms.txt) are built in.
- **Declarative Starlark Providers:** 166 built-in Providers defined in `provider.star` without recompiling the core binary.

## Help shape our roadmap

Star the projects you find most useful. Your stars help us decide where to
invest more development time and resources.

Open an issue in the relevant repository to report bugs, suggest features, or
share the needs of your real development, CI, and agent workflows. Your
feedback helps us improve the VX ecosystem.

If we're missing support for a runtime, tool, or provider you need, tell us
what to support next by [opening a request](https://github.com/vx-org/vx/issues).

## Architecture

```mermaid
flowchart LR
    Command["Command or vx.toml"] --> VX["VX CLI & Resolver (vx-org/vx)"]
    VX --> Provider["Starlark Providers (provider.star)"]
    Provider --> Mirror["Upstream Releases / Mirrors (vx-org/mirrors)"]
    Provider --> Store["Verified Cache & Store"]
    VX -. "optional Rez boundary" .-> Adapter["vx-rez-adapter → rez-next-runtime"]
    Store --> Env["Prepared Environment"]
    Adapter -.-> Env
    Env --> Process["Native Process"]
```

The Rust workspace separates CLI dispatch, orchestration, runtime management, and Starlark provider evaluation. For larger application and studio environments, the Rez distribution track adds an explicit boundary: per-runtime repositories publish checksum-verified Rez bundles (`vx-rez-packages`), `vx-rez-adapter` delegates dependency solving, variant selection, and Rex activation to `rez-next-runtime`, and VX owns acquisition, caching, and execution. Availability of Rez-packaged runtimes is verified independently per release tag and native platform.

## Get started

Install VX and start running commands immediately (see the [Installation Guide](https://vx-org.github.io/vx/guide/installation) and [Getting Started](https://vx-org.github.io/vx/guide/getting-started)):

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/vx-org/vx/main/install.sh | bash
```

```powershell
# Windows (PowerShell)
powershell -c "irm https://raw.githubusercontent.com/vx-org/vx/main/install.ps1 | iex"
```

Declare project runtimes in [`vx.toml`](https://vx-org.github.io/vx/config/vx-toml), then initialize and enter the environment:

```console
vx setup
vx dev
```

### For AI Agents & MCP Clients

Point MCP server entries directly at `vx` so tools install transparently on first invocation:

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

- Machine-readable docs index: [`https://vx-org.github.io/vx/llms.txt`](https://vx-org.github.io/vx/llms.txt) and [`llms-full.txt`](https://vx-org.github.io/vx/llms-full.txt)
- Agent rules & skills: [`AGENTS.md`](https://github.com/vx-org/vx/blob/main/AGENTS.md) · [`skills/`](https://github.com/vx-org/vx/tree/main/skills)

## Ecosystem

| Repository | Role | Scope & Status |
| --- | --- | --- |
| [`vx`](https://github.com/vx-org/vx) | Core CLI, resolver, cache, `vx.toml` project environments, and 166 Starlark Providers | Active releases ([Docs](https://vx-org.github.io/vx/)) |
| [`rez-next`](https://github.com/vx-org/rez-next) | Rust implementation of common Rez package-management workflows, Python bindings, and `rez-next-runtime` SDK | Pre-1.0, curated compatibility ([Readiness](https://github.com/vx-org/rez-next/blob/main/docs/production-readiness.md)) |
| [`vx-rez-adapter`](https://github.com/vx-org/vx-rez-adapter) | Rust bridge between VX and `rez-next-runtime` (resolution, env deltas, direct process launch) | Published crate ([`0.1.2`](https://github.com/vx-org/vx-rez-adapter/releases)) |
| [`vx-rez-packages`](https://github.com/vx-org/vx-rez-packages) | Shared schema-v1 bundle builder, checksum verification, and reusable native release workflow | Shared tooling |
| [`mirrors`](https://github.com/vx-org/mirrors) | Permanent GitHub Releases binary archive for 130 VX provider tools | Automated nightly sync |
| [`witr`](https://github.com/vx-org/witr) | Verified `witr` Rez runtime packages with upstream provenance and 6 native target recipes | Runtime package repo |
| [`python`](https://github.com/vx-org/python) | Verified CPython 3.7.9 runtime assets, corresponding sources, and native Rez package definitions | Runtime package repo |

### Provenance & Packaging Contract

Each runtime package repository in `vx-org` must identify its exact upstream source and license, retain legal notices, declare supported platforms, and publish versioned assets with mandatory SHA-256 checksums. Native platform validation and published release readback establish availability — source definitions alone do not.

Upstream projects retain their ownership, licenses, and support commitments. Redistribution follows each runtime's license and corresponding source obligations.

## Contribute

- Report CLI, provider, or environment issues in [`vx-org/vx/issues`](https://github.com/vx-org/vx/issues), or read [Creating a Provider](https://vx-org.github.io/vx/guide/creating-provider).
- Report solver, SDK, adapter, mirror, or runtime-bundle issues in the owning repository with version, platform, exact command, and diagnostic output. Never include tokens or credentials.
