import { createFileRoute } from "@tanstack/react-router";
import { Radio, ShieldAlert } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CommandBlock from "@/components/CommandBlock";

export const Route = createFileRoute("/_app/connect")({
  head: () => ({
    meta: [
      { title: "Connect · Vdroid" },
      { name: "description", content: "Reach your Android container with adb, scrcpy, tunnels and automation from your own computer." },
    ],
  }),
  component: ConnectPage,
});

const SECTIONS = [
  {
    id: "server",
    eyebrow: "On the server",
    title: "Local adb and a live window",
    body: "Once the container is up, adb sees it as a device on the network. scrcpy gives you the screen, touch and keyboard.",
    blocks: [
      {
        title: "Local access",
        code: [
          "adb connect localhost:5555",
          "adb devices -l",
          "scrcpy -s localhost:5555 --max-size=1024 --bit-rate=8M",
        ].join("\n"),
        note: "scrcpy needs a display. On a headless server, use the tunnel below from your laptop instead.",
      },
    ],
  },
  {
    id: "laptop",
    eyebrow: "From your own computer",
    title: "Tunnel the port instead of opening it",
    body: "An SSH tunnel keeps adb off the public network and needs nothing extra on the server.",
    blocks: [
      {
        title: "SSH tunnel",
        code: [
          "# terminal 1: hold the tunnel open",
          "ssh -N -L 5555:localhost:5555 you@your-server",
          "",
          "# terminal 2: talk to the device as if it were local",
          "adb connect localhost:5555",
          "adb devices",
          "scrcpy -s localhost:5555",
        ].join("\n"),
        note: "A VPN or a private network such as Tailscale works the same way: keep adb on a private address, never on a public one.",
      },
    ],
  },
  {
    id: "automation",
    eyebrow: "Automation",
    title: "Drive the device with plain adb",
    body: "Anything that speaks adb works: shell scripts, Appium, Espresso, CI pipelines. One instance per port keeps parallel runs isolated.",
    blocks: [
      {
        title: "Common automation calls",
        code: [
          "adb install app-release.apk",
          "adb shell am start -n com.example.app/.MainActivity",
          "adb shell input tap 540 1200",
          "adb shell input swipe 540 1800 540 600 300",
          'adb shell input text "hello%sworld"',
          "adb shell uiautomator dump /sdcard/ui.xml && adb pull /sdcard/ui.xml",
          "adb exec-out screencap -p > shot.png",
        ].join("\n"),
        note: "input text uses %s for spaces. uiautomator dump gives you the view tree for assertions.",
      },
    ],
  },
  {
    id: "fleet",
    eyebrow: "Several devices",
    title: "Run a fleet on one host",
    body: "Give every instance its own name, data directory and host port, then address them individually.",
    blocks: [
      {
        title: "Two instances",
        code: [
          "docker run -itd --privileged --name redroid-a \\",
          "  -v ~/redroid/a-data:/data -p 127.0.0.1:5556:5555 \\",
          "  redroid/redroid:13.0.0-latest androidboot.redroid_gpu_mode=guest",
          "",
          "docker run -itd --privileged --name redroid-b \\",
          "  -v ~/redroid/b-data:/data -p 127.0.0.1:5557:5555 \\",
          "  redroid/redroid:13.0.0-latest androidboot.redroid_gpu_mode=guest",
          "",
          "adb connect localhost:5556",
          "adb connect localhost:5557",
          "adb devices",
          "adb -s localhost:5556 shell",
        ].join("\n"),
        note: "Without -s, adb refuses to act when more than one device is attached.",
      },
    ],
  },
  {
    id: "stream",
    eyebrow: "Screen sharing",
    title: "Low-latency video without a client",
    body: "redroid's built-in WebRTC frontend is still planned upstream. Until then, pipe the device encoder into a player.",
    blocks: [
      {
        title: "H.264 over adb into ffplay",
        code: [
          "adb exec-out screenrecord --output-format=h264 --time-limit 180 - \\",
          "  | ffplay -framerate 60 -probesize 32 -sync ext -",
        ].join("\n"),
        note: "Read-only, and fine for dashboards or demos. For interactive control, scrcpy is the better tool.",
      },
    ],
  },
];

function ConnectPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Connect"
        title="Your device, from anywhere."
        description="adb and scrcpy run on your own computer. The container only has to expose one port, and that port should stay private."
      />

      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8">
        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.id}>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-primary/80">{section.eyebrow}</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">{section.title}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{section.body}</p>
              <div className="mt-4 space-y-3">
                {section.blocks.map((block) => (
                  <CommandBlock key={block.title} title={block.title} code={block.code} note={block.note} />
                ))}
              </div>
            </section>
          ))}

          <section>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-amber-200/80">Security</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">If you must open the port</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
              adb is a shell. Restrict the port to a single source address and keep the default deny rule in place.
            </p>
            <div className="mt-4 space-y-3">
              <CommandBlock
                title="ufw allowlist"
                code={[
                  "sudo ufw default deny incoming",
                  "sudo ufw allow from 203.0.113.10 to any port 5555 proto tcp",
                  "sudo ufw enable",
                  "sudo ufw status verbose",
                ].join("\n")}
                note="Replace the address with your own. Even then, a tunnel is safer than an allowlisted public port."
              />
            </div>
            <div className="mt-3 flex gap-3 rounded-xl border border-amber-300/20 bg-amber-400/[0.05] p-4">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/90" />
              <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                An open adb port has been used to compromise both containers and their hosts. Treat it like an SSH
                key, not like a web port.
              </p>
            </div>
          </section>

          <section className="flex gap-3 rounded-xl border border-border bg-card/50 p-4">
            <Radio className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
            <p className="text-[12.5px] leading-relaxed text-muted-foreground">
              Multiple devices on one port are impossible: one host port maps to one instance. Plan your port range
              before you start a fleet, for example 5555 to 5599.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}