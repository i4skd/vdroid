export const GUIDE_STEPS = [
  {
    id: "host",
    title: "Check the host",
    summary: "Ubuntu 20.04 or newer on a kernel with binder support, with sudo access.",
    blocks: [
      {
        title: "Host facts",
        code: "uname -r\nlsb_release -ds\nnproc\nfree -h\ndf -h /var/lib",
      },
    ],
    notes: [
      "Ubuntu 22.04 LTS or 24.04 with a 5.15+ kernel is the smoothest path. 20.04 works on kernel 5.4.",
      "KVM is not required. redroid needs binder, not hardware virtualization, so a plain VPS is enough as long as the provider allows loading kernel modules.",
    ],
  },
  {
    id: "modules",
    title: "Load binder",
    summary: "Install the extra kernel modules and load binder (plus ashmem or memfd).",
    blocks: [
      {
        title: "Modules",
        code: [
          "sudo apt update",
          "sudo apt install -y linux-modules-extra-$(uname -r)",
          'sudo modprobe binder_linux devices="binder,hwbinder,vndbinder"',
          "sudo modprobe ashmem_linux",
          'lsmod | grep -E "binder_linux|ashmem_linux"',
        ].join("\n"),
        note: "On kernel 5.18 and newer the ashmem module no longer exists. Skip that line and boot Android with androidboot.use_memfd=true instead.",
      },
      {
        title: "Keep them loaded after a reboot",
        code: [
          'echo -e "binder_linux\\nashmem_linux" | sudo tee /etc/modules-load.d/redroid.conf',
          'echo \'options binder_linux devices="binder,hwbinder,vndbinder"\' | sudo tee /etc/modprobe.d/redroid.conf',
        ].join("\n"),
        note: "Drop the ashmem entry from the first file if your kernel is 5.18 or newer.",
      },
    ],
    notes: ["If lsmod shows nothing, the module did not load. dmesg -T usually says why."],
  },
  {
    id: "docker",
    title: "Install Docker",
    summary: "Get the container runtime in place and make it usable without sudo.",
    blocks: [
      {
        title: "Docker Engine",
        code: [
          "curl -fsSL https://get.docker.com | sudo sh",
          "sudo usermod -aG docker $USER",
          "newgrp docker",
          "docker run --rm hello-world",
        ].join("\n"),
      },
    ],
    notes: [
      "Podman works as well; swap docker for podman in the launch command and add --privileged the same way.",
      "For Kubernetes, skip straight to the last step and install k3s or your cluster's runtime instead.",
    ],
  },
  {
    id: "launch",
    title: "Launch an instance",
    summary: "One container equals one Android device with its own /data partition.",
    blocks: [
      {
        title: "Android 13, 1080x2400, software rendering",
        code: [
          "docker run -itd --privileged \\",
          "  --name redroid-13 \\",
          "  -v ~/redroid/13-data:/data \\",
          "  -p 127.0.0.1:5555:5555 \\",
          "  --pull always \\",
          "  redroid/redroid:13.0.0-latest \\",
          "  androidboot.redroid_width=1080 \\",
          "  androidboot.redroid_height=2400 \\",
          "  androidboot.redroid_dpi=420 \\",
          "  androidboot.redroid_fps=60 \\",
          "  androidboot.redroid_gpu_mode=guest",
        ].join("\n"),
        note: "Swap the image tag for 11.0.0-latest, 14.0.0-latest, 15.0.0-latest or 16.0.0-latest to change the Android release. Add _64only before -latest for 64-bit only images.",
      },
      {
        title: "Check it is alive",
        code: "docker ps --filter name=redroid\ndocker logs --tail 40 redroid-13",
      },
    ],
    notes: [
      "--privileged is required: the container mounts binder devices and needs full device access.",
      "Each instance needs its own host port and its own data directory.",
    ],
  },
  {
    id: "adb",
    title: "Connect over adb",
    summary: "Talk to the device exactly like a phone plugged into USB.",
    blocks: [
      {
        title: "adb",
        code: [
          "sudo apt install -y android-tools-adb",
          "adb connect localhost:5555",
          "adb devices",
          "adb shell getprop ro.build.version.release",
        ].join("\n"),
        note: "From another machine, tunnel first: ssh -N -L 5555:localhost:5555 you@server, then adb connect localhost:5555.",
      },
    ],
    notes: [
      "Never publish 5555 on a public interface. adb gives shell and root-level access to the container and to the host it runs on.",
      "adb devices should list localhost:5555 as device, not offline.",
    ],
  },
  {
    id: "screen",
    title: "See the screen",
    summary: "scrcpy for a live window, screencap and screenrecord for automation.",
    blocks: [
      {
        title: "Live screen and captures",
        code: [
          "sudo apt install -y scrcpy",
          "scrcpy -s localhost:5555 --max-size=1024",
          "adb exec-out screencap -p > screen.png",
          "adb shell screenrecord --time-limit 20 /sdcard/demo.mp4",
          "adb pull /sdcard/demo.mp4",
        ].join("\n"),
        note: "scrcpy runs on your own computer and drives the device over adb, so no extra service is needed inside the container.",
      },
    ],
    notes: ["Lower --max-size or --bit-rate on a slow link. The screen keeps its configured resolution."],
  },
  {
    id: "gpu",
    title: "Turn on GPU acceleration",
    summary: "Pass the host render node and switch the renderer to host mode.",
    blocks: [
      {
        title: "Confirm the host GPU",
        code: [
          "ls -l /dev/dri",
          "sudo apt install -y mesa-utils",
          'glxinfo -B | grep "OpenGL renderer"',
        ].join("\n"),
      },
      {
        title: "Launch with host rendering",
        code: [
          "docker run -itd --privileged \\",
          "  --name redroid-13-gpu \\",
          "  -v ~/redroid/13-gpu:/data \\",
          "  -p 127.0.0.1:5556:5555 \\",
          "  --device /dev/dri \\",
          "  redroid/redroid:13.0.0-latest \\",
          "  androidboot.redroid_width=1080 \\",
          "  androidboot.redroid_height=2400 \\",
          "  androidboot.redroid_dpi=420 \\",
          "  androidboot.redroid_fps=60 \\",
          "  androidboot.redroid_gpu_mode=host",
        ].join("\n"),
        note: "If the UI flickers, pin the render node explicitly: androidboot.redroid_gpu_node=/dev/dri/renderD128.",
      },
    ],
    notes: [
      "Host mode needs a Mesa-capable GPU, typically Intel or AMD. NVIDIA cards are not supported for host mode, so keep guest mode there.",
      "Guest mode uses SwiftShader on the CPU: fine for testing, slow for games.",
    ],
  },
  {
    id: "gms",
    title: "Add Google services",
    summary: "Patch GApps into the image, then certify the device for Play.",
    blocks: [
      {
        title: "Build a GApps image",
        code: [
          "sudo apt install -y git python3 lzip",
          "git clone https://github.com/ayasa520/redroid-script.git",
          "cd redroid-script",
          "python3 redroid.py -a 13.0.0 -g",
        ].join("\n"),
        note: "The result is a local image named redroid/redroid:13.0.0-gapps. Run the container from that tag instead of -latest.",
      },
      {
        title: "Play Protect certification",
        code: [
          "adb root",
          'adb shell \'sqlite3 /data/data/com.google.android.gsf/databases/gservices.db "select * from main where name = \\"android_id\\";"\'',
        ].join("\n"),
        note: "Register the returned Android ID at google.com/android/uncertified, then sign in to the Play Store.",
      },
    ],
    notes: [
      "GApps are not redistributable inside the official images, which is why the script patches them locally.",
      "Give the device a minute after first boot before opening the Play Store.",
    ],
  },
  {
    id: "arm",
    title: "Run ARM apps",
    summary: "Add libndk_translation so ARM-only apps run on an x86 host.",
    blocks: [
      {
        title: "Build an image with libndk",
        code: [
          "cd redroid-script",
          "python3 redroid.py -a 13.0.0 -n",
        ].join("\n"),
      },
      {
        title: "Boot with the native bridge properties",
        code: [
          "docker run -itd --privileged \\",
          "  --name redroid-13-ndk \\",
          "  -v ~/redroid/13-ndk:/data \\",
          "  -p 127.0.0.1:5557:5555 \\",
          "  redroid/redroid:13.0.0-ndk \\",
          "  androidboot.redroid_width=1080 \\",
          "  androidboot.redroid_height=2400 \\",
          "  androidboot.use_memfd=true \\",
          "  ro.product.cpu.abilist=x86_64,arm64-v8a,x86,armeabi-v7a,armeabi \\",
          "  ro.product.cpu.abilist64=x86_64,arm64-v8a \\",
          "  ro.product.cpu.abilist32=x86,armeabi-v7a,armeabi \\",
          "  ro.dalvik.vm.isa.arm=x86 \\",
          "  ro.dalvik.vm.isa.arm64=x86_64 \\",
          "  ro.enable.native.bridge.exec=1 \\",
          "  ro.vendor.enable.native.bridge.exec=1 \\",
          "  ro.vendor.enable.native.bridge.exec64=1 \\",
          "  ro.dalvik.vm.native.bridge=libndk_translation.so",
        ].join("\n"),
        note: "64-bit only images need the shorter set: abilist=x86_64,arm64-v8a, abilist64, isa.arm64, native.bridge.exec and native.bridge. The configurator writes the right one.",
      },
      {
        title: "Verify",
        code: [
          "adb shell getprop ro.product.cpu.abilist",
          "adb shell getprop ro.dalvik.vm.native.bridge",
        ].join("\n"),
      },
    ],
    notes: [
      "Translation is not emulation of the full device: heavy 3D games will be slower than native x86 builds.",
      "If ARM apps still refuse to install, the bridge properties are missing from the boot arguments.",
    ],
  },
  {
    id: "persist",
    title: "Persist and restart",
    summary: "Keep the user partition, restart the device, and bring it back after a reboot.",
    blocks: [
      {
        title: "Restart and auto-start",
        code: [
          "docker stop redroid-13",
          "docker start redroid-13",
          "docker update --restart unless-stopped redroid-13",
          "adb connect localhost:5555",
        ].join("\n"),
      },
      {
        title: "Back up the device",
        code: "sudo tar -czf redroid-13-data.tar.gz -C ~/redroid 13-data",
      },
    ],
    notes: [
      "/data holds the entire user partition: installed apps, accounts and settings.",
      "Never run two containers on the same data directory at once.",
    ],
  },
  {
    id: "kubernetes",
    title: "Run it on Kubernetes",
    summary: "A privileged pod per device, with the host render node and data mounted.",
    blocks: [
      {
        title: "redroid-13.yaml",
        code: [
          "apiVersion: apps/v1",
          "kind: Deployment",
          "metadata:",
          "  name: redroid-13",
          "spec:",
          "  replicas: 1",
          "  selector:",
          "    matchLabels: { app: redroid-13 }",
          "  template:",
          "    metadata:",
          "      labels: { app: redroid-13 }",
          "    spec:",
          "      containers:",
          "        - name: redroid",
          "          image: redroid/redroid:13.0.0-latest",
          "          securityContext:",
          "            privileged: true",
          "          args:",
          "            - androidboot.redroid_width=1080",
          "            - androidboot.redroid_height=2400",
          "            - androidboot.redroid_dpi=420",
          "            - androidboot.redroid_fps=60",
          "            - androidboot.redroid_gpu_mode=host",
          "            - androidboot.use_memfd=true",
          "          ports:",
          "            - containerPort: 5555",
          "          volumeMounts:",
          "            - { name: data, mountPath: /data }",
          "            - { name: dri, mountPath: /dev/dri }",
          "      volumes:",
          "        - name: data",
          "          hostPath: { path: /var/lib/redroid/13, type: DirectoryOrCreate }",
          "        - name: dri",
          "          hostPath: { path: /dev/dri, type: Directory }",
        ].join("\n"),
      },
      {
        title: "Apply and reach it",
        code: [
          "kubectl apply -f redroid-13.yaml",
          "kubectl port-forward deploy/redroid-13 5555:5555",
          "adb connect localhost:5555",
        ].join("\n"),
        note: "Pin the pod to a GPU node and give every replica its own hostPath. One pod equals one device.",
      },
    ],
    notes: [
      "Privileged pods are unavoidable: binder is a kernel device, not a userspace service.",
      "The hostPath data volume is node-local, so a rescheduled pod needs the same node or a shared volume.",
    ],
  },
];