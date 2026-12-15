import Chips from "@/components/configure/Chips";
import Field from "@/components/configure/Field";
import ToggleRow from "@/components/configure/ToggleRow";
import { Input } from "@/components/ui/input";
import { ANDROID_VERSIONS, DISPLAY_PRESETS, GPU_MODES, supports64Only } from "@/lib/redroid";

function Section({ title, caption, children }) {
  return (
    <section className="min-w-0 border-t border-border p-4 first:border-t-0 sm:p-5">
      <div className="mb-4">
        <h2 className="text-[13px] font-medium tracking-tight">{title}</h2>
        {caption ? <p className="mt-0.5 text-[11.5px] text-muted-foreground">{caption}</p> : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function ConfigForm({ config, update }) {
  const wide = supports64Only(config.version);

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card/40">
      <Section title="Device" caption="One container is one device.">
        <Field label="Instance name" hint="Used for the container name and the default data directory.">
          <Input
            value={config.name}
            onChange={(event) => update({ name: event.target.value })}
            placeholder="android-13"
            className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
          />
        </Field>

        <Field label="Android version">
          <Chips
            value={config.version}
            onChange={(value) => update({ version: value })}
            options={ANDROID_VERSIONS}
          />
        </Field>

        <Field
          label="Image architecture"
          hint={wide ? "64-bit only images skip 32-bit support and boot faster." : "64-bit only images exist from Android 12 upward."}
        >
          <Chips
            value={config.arch}
            onChange={(value) => update({ arch: value })}
            options={
              wide
                ? [
                    { value: "full", label: "Full · 32 + 64" },
                    { value: "64only", label: "64-bit only" },
                  ]
                : [{ value: "full", label: "Full · 32 + 64" }]
            }
          />
        </Field>
      </Section>

      <Section title="Display" caption="Resolution, density and frame rate are boot properties.">
        <Field label="Preset">
          <Chips
            value={config.preset}
            onChange={(value) => {
              const preset = DISPLAY_PRESETS.find((item) => item.value === value);
              if (preset) {
                update({ preset: preset.value, width: preset.width, height: preset.height, dpi: preset.dpi });
              }
            }}
            options={DISPLAY_PRESETS}
          />
        </Field>

        <div className="grid grid-cols-3 gap-2.5">
          <Field label="Width">
            <Input
              type="number"
              value={config.width}
              onChange={(event) => update({ width: Number(event.target.value) || 0, preset: "custom" })}
              className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
            />
          </Field>
          <Field label="Height">
            <Input
              type="number"
              value={config.height}
              onChange={(event) => update({ height: Number(event.target.value) || 0, preset: "custom" })}
              className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
            />
          </Field>
          <Field label="DPI">
            <Input
              type="number"
              value={config.dpi}
              onChange={(event) => update({ dpi: Number(event.target.value) || 0, preset: "custom" })}
              className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
            />
          </Field>
        </div>

        <Field label="Frame rate">
          <Chips
            value={String(config.fps)}
            onChange={(value) => update({ fps: Number(value) })}
            options={[
              { value: "30", label: "30 fps" },
              { value: "60", label: "60 fps" },
              { value: "90", label: "90 fps" },
            ]}
          />
        </Field>
      </Section>

      <Section title="Rendering" caption="Host mode passes the real GPU through to Android.">
        <Field
          label="GPU mode"
          hint={
            config.gpu === "guest"
              ? "SwiftShader renders on the CPU: portable, but slow for games."
              : "Needs a Mesa-capable GPU on the host. NVIDIA cards must use software mode."
          }
        >
          <Chips value={config.gpu} onChange={(value) => update({ gpu: value })} options={GPU_MODES} />
        </Field>

        <div className="space-y-2">
          <ToggleRow
            title="Google services"
            description="Patches GApps into a local image with redroid-script. Needs Play Protect certification afterwards."
            checked={config.gms}
            onCheckedChange={(value) => update({ gms: value })}
          />
          <ToggleRow
            title="ARM translation"
            description="Adds libndk_translation so ARM-only apps run on an x86 host."
            checked={config.armBridge}
            onCheckedChange={(value) => update({ armBridge: value })}
          />
          <ToggleRow
            title="memfd instead of ashmem"
            description="Required on kernel 5.18 and newer, where ashmem was removed."
            checked={config.memfd}
            onCheckedChange={(value) => update({ memfd: value })}
          />
        </div>
      </Section>

      <Section title="Network & storage" caption="Each instance needs its own port and data directory.">
        <div className="grid grid-cols-[110px_1fr] gap-2.5">
          <Field label="Host port">
            <Input
              type="number"
              value={config.port}
              onChange={(event) => update({ port: Number(event.target.value) || 5555 })}
              className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
            />
          </Field>
          <Field label="Data directory">
            <Input
              value={config.dataPath}
              onChange={(event) => update({ dataPath: event.target.value })}
              className="h-9 rounded-lg bg-white/[0.03] font-mono text-[12px]"
            />
          </Field>
        </div>

        <Field
          label="Port binding"
          hint={
            config.bind === "all"
              ? "Publishing on all interfaces exposes full adb control to anyone who can reach the port."
              : "Localhost only. Use an SSH tunnel to reach it from your laptop."
          }
        >
          <Chips
            value={config.bind}
            onChange={(value) => update({ bind: value })}
            options={[
              { value: "localhost", label: "Localhost only" },
              { value: "all", label: "All interfaces" },
            ]}
          />
        </Field>
      </Section>
    </div>
  );
}