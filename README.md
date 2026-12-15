# vDroid

Plan, launch and connect containerized Android instances on your own Ubuntu
host — ReDroid, Docker, GPU rendering, ADB and scrcpy.

vDroid turns the ReDroid setup into a guided product experience:

- **Overview** — architecture map and quick start for Android in Docker
- **Configure** — shape an instance (Android version, display, DPI, GPU) and
  get the exact launch plan and commands
- **Guide** — step-by-step deployment on Ubuntu: kernel modules (binder),
  Docker, GPU, GApps and libndk
- **Connect** — reach the Android container with ADB, scrcpy and SSH tunnels
- **Instances** — save and manage your instance configurations
- **Troubleshooting** — common blockers and their fixes

For app testing, automation and development on your own hardware. ADB should
stay bound to localhost; use an SSH tunnel for remote access.

## Run locally

No account and no backend: saved configurations and setup progress live in
your browser's local storage.

```bash
git clone https://github.com/i4skd/vdroid.git
cd vdroid
npm install
npm run dev
```

Then open the localhost URL Vite prints in your terminal.

## Build

```bash
npm run build
npm run preview
```

## Stack

React 19, TanStack Start / Router / Query, Tailwind CSS, Radix UI, Vite.

Built by Issam Keddar.
