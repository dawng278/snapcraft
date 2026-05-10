# SnapCraft — Minimal MVP scaffold

This repository is a starter scaffold for SnapCraft (Tauri + React MVP).

Requirements
- Node.js 16+ and npm
- Rust toolchain (rustup + cargo)
- Tauri prerequisites (see https://tauri.app/v1/guides/getting-started/prerequisites)
- snapcraft (if you want to build snaps locally)

Dev

1. Install Node deps:

```bash
npm install
```

2. Install Rust toolchain (if not installed):

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup toolchain add stable
```

3. Run frontend dev server:

```bash
npm run dev
```

4. (Optional) Run Tauri dev (requires Tauri CLI):

```bash
npx tauri dev
```

Build

```bash
npm run build
npx tauri build
```

Packaging (snap)

- A minimal `snapcraft.yaml` is included as a starting point. Building snaps locally requires `snapcraft` and may need LXD/docker.

Repository

This scaffold will be pushed to your GitHub repo as requested. If push fails due to credentials, please provide access or run the push commands locally.

License: MIT

