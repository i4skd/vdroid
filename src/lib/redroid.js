export const ANDROID_VERSIONS = [
  { value: "16.0.0", label: "16" },
  { value: "15.0.0", label: "15" },
  { value: "14.0.0", label: "14" },
  { value: "13.0.0", label: "13" },
  { value: "12.0.0", label: "12" },
  { value: "11.0.0", label: "11" },
  { value: "10.0.0", label: "10" },
  { value: "9.0.0", label: "9" },
  { value: "8.1.0", label: "8.1" },
];

export const DISPLAY_PRESETS = [
  { value: "phone", label: "Phone · 1080p", width: 1080, height: 2400, dpi: 420 },
  { value: "compact", label: "Compact · 720p", width: 720, height: 1280, dpi: 320 },
  { value: "tablet", label: "Tablet", width: 1600, height: 2560, dpi: 320 },
  { value: "landscape", label: "Landscape", width: 1920, height: 1080, dpi: 240 },
];

export const GPU_MODES = [
  { value: "host", label: "Host GPU" },
  { value: "guest", label: "Software" },
  { value: "auto", label: "Auto" },
];

export const DEFAULT_CONFIG = {
  name: "android-13",
  version: "13.0.0",
  arch: "full",
  preset: "phone",
  width: 1080,
  height: 2400,
  dpi: 420,
  fps: 60,
  gpu: "host",
  gms: false,
  armBridge: false,
  memfd: true,
  port: 5555,
  bind: "localhost",
  dataPath: "~/redroid/android-13-data",
};

const NATIVE_BRIDGE_FULL = [
  "ro.product.cpu.abilist=x86_64,arm64-v8a,x86,armeabi-v7a,armeabi",
  "ro.product.cpu.abilist64=x86_64,arm64-v8a",
  "ro.product.cpu.abilist32=x86,armeabi-v7a,armeabi",
  "ro.dalvik.vm.isa.arm=x86",
  "ro.dalvik.vm.isa.arm64=x86_64",
  "ro.enable.native.bridge.exec=1",
  "ro.vendor.enable.native.bridge.exec=1",
  "ro.vendor.enable.native.bridge.exec64=1",
  "ro.dalvik.vm.native.bridge=libndk_translation.so",
  "ro.ndk_translation.version=0.2.3",
];

const NATIVE_BRIDGE_64ONLY = [
  "ro.product.cpu.abilist=x86_64,arm64-v8a",
  "ro.product.cpu.abilist64=x86_64,arm64-v8a",
  "ro.dalvik.vm.isa.arm64=x86_64",
  "ro.enable.native.bridge.exec=1",
  "ro.dalvik.vm.native.bridge=libndk_translation.so",
];

export function supports64Only(version) {
  return Number(String(version).split(".")[0]) >= 12;
}

export function slug(value) {
  const cleaned = String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return cleaned || "android";
}

export function imageName(config) {
  const extras = [];
  if (config.gms) extras.push("gapps");
  if (config.armBridge) extras.push("ndk");
  const base = `redroid/redroid:${config.version}${config.arch === "64only" ? "_64only" : ""}`;
  return extras.length ? `${base}-${extras.join("-")}` : `${base}-latest`;
}

export function containerName(config) {
  return `redroid-${slug(config.name)}`;
}

function bootProps(config) {
  const props = [
    `androidboot.redroid_width=${config.width}`,
    `androidboot.redroid_height=${config.height}`,
    `androidboot.redroid_dpi=${config.dpi}`,
    `androidboot.redroid_fps=${config.fps}`,
    `androidboot.redroid_gpu_mode=${config.gpu}`,
  ];
  if (config.memfd) props.push("androidboot.use_memfd=true");
  if (config.armBridge) {
    props.push(...(config.arch === "64only" ? NATIVE_BRIDGE_64ONLY : NATIVE_BRIDGE_FULL));
  }
  return props;
}

export function launchCommand(config) {
  const bind = config.bind === "all" ? `${config.port}` : `127.0.0.1:${config.port}`;
  const args = ["docker run -itd --privileged \\"];
  args.push(`  --name ${containerName(config)} \\`);
  args.push(`  -v ${config.dataPath}:/data \\`);
  args.push(`  -p ${bind}:5555 \\`);
  if (config.gpu !== "guest") args.push("  --device /dev/dri \\");
  if (!config.gms && !config.armBridge) args.push("  --pull always \\");
  args.push(`  ${imageName(config)} \\`);
  const props = bootProps(config);
  props.forEach((prop, index) => {
    args.push(`  ${prop}${index === props.length - 1 ? "" : " \\"}`);
  });
  return args.join("\n");
}

export function buildPlan(config) {
  const blocks = [];

  const host = [
    "sudo apt update",
    "sudo apt install -y linux-modules-extra-$(uname -r)",
    'sudo modprobe binder_linux devices="binder,hwbinder,vndbinder"',
  ];
  if (!config.memfd) host.push("sudo modprobe ashmem_linux");
  host.push('lsmod | grep -E "binder_linux|ashmem_linux"');

  blocks.push({
    id: "host",
    title: "Prepare the host",
    code: host.join("\n"),
    note: config.memfd
      ? "memfd is on, so ashmem is not loaded. That is the right choice on kernels 5.18 and newer, where ashmem was removed."
      : "ashmem is loaded because memfd is off. On kernel 5.18+ this module no longer exists, so switch memfd back on.",
  });

  if (config.gms || config.armBridge) {
    const flags = `-${config.gms ? "g" : ""}${config.armBridge ? "n" : ""}`;
    const versionArg = `${config.version}${config.arch === "64only" ? "_64only" : ""}`;
    blocks.push({
      id: "image",
      title: "Build the image with extras",
      code: [
        "sudo apt install -y git python3 lzip",
        "git clone https://github.com/ayasa520/redroid-script.git",
        "cd redroid-script",
        `python3 redroid.py -a ${versionArg} ${flags}`,
      ].join("\n"),
      note: `Builds a local image named ${imageName(config)}. The script patches Google services and libndk_translation into the official image without a full Android rebuild.`,
    });
  }

  blocks.push({
    id: "launch",
    title: "Launch the container",
    code: launchCommand(config),
    note:
      config.gpu === "guest"
        ? "Software rendering (SwiftShader) needs no GPU device. It is the safest path on hosts without a Mesa-capable GPU."
        : "Host GPU mode passes /dev/dri through. The host needs a working Mesa driver, usually Intel or AMD.",
  });

  const connect = [
    "adb connect localhost:5555",
    "adb devices",
    "scrcpy -s localhost:5555",
  ];
  blocks.push({
    id: "connect",
    title: "Connect over adb",
    code: connect.join("\n"),
    note:
      config.bind === "all"
        ? "This instance is published on every network interface. Anyone who can reach the port gets full adb control of the device. Restrict it with a firewall or switch the binding back to localhost."
        : "The adb port is bound to localhost only. Reach it from another machine through an SSH tunnel, never by opening the port.",
  });

  if (config.bind !== "all") {
    blocks.push({
      id: "tunnel",
      title: "Reach it from your laptop",
      code: [
        "# on your laptop, forwards your local 5555 to the server",
        "ssh -N -L 5555:localhost:5555 you@your-server",
        "",
        "# in a second terminal",
        "adb connect localhost:5555",
        "scrcpy -s localhost:5555",
      ].join("\n"),
      note: "The tunnel keeps adb off the public network while still letting you use local adb and scrcpy.",
    });
  }

  return blocks;
}

export function toRecord(config) {
  return {
    name: config.name,
    android_version: config.version,
    arch: config.arch,
    width: config.width,
    height: config.height,
    dpi: config.dpi,
    fps: config.fps,
    gpu_mode: config.gpu,
    gms: config.gms,
    arm_bridge: config.armBridge,
    use_memfd: config.memfd,
    port: config.port,
    bind_localhost: config.bind === "localhost",
    data_path: config.dataPath,
  };
}

export function toConfig(record) {
  return {
    name: record.name || "android",
    version: record.android_version || DEFAULT_CONFIG.version,
    arch: record.arch || "full",
    preset: "custom",
    width: record.width || 1080,
    height: record.height || 2400,
    dpi: record.dpi || 420,
    fps: record.fps || 60,
    gpu: record.gpu_mode || "guest",
    gms: Boolean(record.gms),
    armBridge: Boolean(record.arm_bridge),
    memfd: record.use_memfd !== false,
    port: record.port || 5555,
    bind: record.bind_localhost === false ? "all" : "localhost",
    dataPath: record.data_path || `~/redroid/${slug(record.name)}-data`,
  };
}