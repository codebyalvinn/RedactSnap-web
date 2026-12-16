"use client";

import { m, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useState } from "react";
import { Hand } from "@/components/mockups/Hand";
import { KeyOverlay } from "@/components/mockups/KeyOverlay";
import { MacKeyboard } from "@/components/mockups/MacKeyboard";
import { ReachLine } from "@/components/mockups/ReachLine";
import { useScene } from "@/components/sections/story/StoryScene";
import { Later } from "@/components/ui/Later";
import { SFIcon } from "@/components/ui/SFIcon";
import { demoSecrets } from "@/lib/demo-data";
import type { KeyId } from "@/lib/keyboardLayout";
import { usePlayback } from "@/lib/scroll/usePlayback";
import { useSeg } from "@/lib/scroll/useSeg";
import { useTouch } from "@/lib/scroll/useTouch";
import { builtInScreenshot, product } from "@/lib/site";

const tokens = [demoSecrets.email, demoSecrets.apiKey];

function Token({ text, p, from }: { text: string; p: MotionValue<number>; from: number | null }) {
  const start = from ?? 2;
  const blurred = useSeg(p, start, start + 0.06);
  const sharp = useTransform(blurred, [0, 1], [1, 0]);
  return (
    <p className="relative w-fit font-mono text-[1.05em]">
      <m.span style={{ opacity: sharp }}>{text}</m.span>
      <m.span className="absolute inset-[-0.1em] rounded-[0.3em] outline-[1.5px] outline-redact outline-solid" style={{ opacity: blurred }}>
        <span className="absolute inset-[0.1em] blur-[0.35em]">{text}</span>
      </m.span>
    </p>
  );
}

/** The tiny screen above each keyboard: select, then what each tool leaves you with. */
function MiniScreen({ p, redacts }: { p: MotionValue<number>; redacts: boolean }) {
  const grow = useSeg(p, 0.42, 0.56);
  const cross = useSeg(p, 0.34, 0.4);
  const x = useTransform(grow, (k) => `${k * 18.6}em`);
  const y = useTransform(grow, (k) => `${k * 7.9}em`);
  const selection = useTransform(p, [0.34, 0.4, 0.6, 0.64], [0, 1, 1, 0]);
  const done = useSeg(p, 0.74, 0.8);
  const land = useTransform(done, (k) => `${(1 - k) * -2}em`);
  return (
    <div className="wallpaper relative h-[9.4em] overflow-hidden rounded-[0.8em] shadow-hairline">
      <div className="absolute top-[1em] left-[1.5em] w-[17.4em] rounded-[0.7em] bg-canvas px-[1em] py-[0.9em] shadow-card">
        <p className="mb-[0.5em] text-[0.8em] text-ink-2">Customer</p>
        <div className="space-y-[0.5em]">
          {tokens.map((text, i) => (
            <Token key={text} text={text} p={p} from={redacts ? 0.62 + i * 0.05 : null} />
          ))}
        </div>
      </div>
      <m.div className="absolute top-[0.5em] left-[1em] h-[7.9em] w-[18.6em] origin-top-left bg-accent/15" style={{ scaleX: grow, scaleY: grow, opacity: selection }} />
      <m.div className="absolute top-[0.5em] left-[1em]" style={{ opacity: selection, x, y }}>
        <m.span className="absolute -top-[0.9em] left-0 h-[1.8em] w-px bg-ink" style={{ opacity: cross }} />
        <m.span className="absolute top-0 -left-[0.9em] h-px w-[1.8em] bg-ink" style={{ opacity: cross }} />
      </m.div>
      {redacts ? (
        <m.p className="glass absolute right-[1em] bottom-[1em] flex items-center gap-[0.5em] rounded-full px-[0.9em] py-[0.4em] font-semibold" style={{ opacity: done, y: land }}>
          <span className="size-[0.6em] rounded-full bg-ok" />2 redacted · Copied ✓
        </m.p>
      ) : (
        <m.div className="absolute right-[1.2em] bottom-[0.8em] flex flex-col items-center gap-[0.4em]" style={{ opacity: done, y: land }}>
          <span className="relative block h-[3.6em] w-[5em] rounded-[0.3em] border border-hairline-strong bg-canvas p-[0.4em] shadow-card">
            <span className="block font-mono text-[0.45em] leading-[1.6]">{tokens[0]}<br />{tokens[1].slice(0, 14)}</span>
            <span className="absolute -top-[0.6em] -right-[0.6em] grid size-[1.5em] place-items-center rounded-full bg-warn font-bold text-ink">!</span>
          </span>
          <span className="text-[0.8em] font-semibold">Screenshot.png</span>
        </m.div>
      )}
    </div>
  );
}

type PanelProps = {
  p: MotionValue<number>;
  name: string;
  pose: "redactsnap" | "builtin";
  third: KeyId;
  redacts: boolean;
  footer: React.ReactNode;
};

function Panel({ p, name, pose, third, redacts, footer }: PanelProps) {
  const reaches = pose === "builtin";
  const shift = useSeg(p, 0.1, 0.17);
  const command = useSeg(p, 0.14, 0.21);
  const last = useSeg(p, reaches ? 0.2 : 0.18, reaches ? 0.32 : 0.25);
  const move = useSeg(p, 0.05, reaches ? 0.26 : 0.16);
  const pressed = { shift: useTouch(shift), command: useTouch(command), [third]: useTouch(last) };
  const line = useSeg(p, 0.28, 0.34);
  return (
    <div className="relative flex h-[37.4em] flex-col overflow-hidden rounded-[1.4em] bg-surface-2 p-[1.2em] md:h-full">
      <div className="mb-[0.9em] flex items-center justify-between">
        <p className="text-[1.15em] font-semibold">{name}</p>
        {footer}
      </div>
      <MiniScreen p={p} redacts={redacts} />
      <div className="relative mx-auto mt-[0.35em] h-[5.4em] w-[7.6em] shrink-0 text-[3em] md:text-[2.5em]">
        <Later>
          <MacKeyboard pressed={pressed} />
          <Hand pose={pose} move={move} press={{ pinky: shift, thumb: command, [reaches ? "index" : "ring"]: last }} />
          <KeyOverlay pressed={pressed} />
        </Later>
        <ReachLine from="command" to={third} side={reaches ? "left" : "right"} show={line} />
      </div>
    </div>
  );
}

const tryKeys = [
  { symbol: "⌘", name: "Command" },
  { symbol: "⇧", name: "Shift" },
  { symbol: "X", name: "X" },
];

/** ⌘⇧X next to ⇧⌘4. An illustration of reach, not a speed test. */
export function ShortcutVisual() {
  const scene = useScene();
  const local = useMotionValue(-1);
  const p = useTransform(() => (local.get() < 0 ? scene.get() : local.get()));
  const { play } = usePlayback(local);
  const [held, setHeld] = useState<readonly string[]>([]);

  const press = (name: string) => {
    const next = held.includes(name) ? held.filter((key) => key !== name) : [...held, name];
    setHeld(next);
    if (next.length < tryKeys.length) return;
    play(2.6, () => {
      local.set(-1);
      setHeld([]);
    });
  };

  return (
    <div className="grid grid-rows-2 gap-[2em] md:grid-cols-2 md:grid-rows-1">
      <Panel
        p={p}
        name={product.name}
        pose="redactsnap"
        third="X"
        redacts
        footer={
          <span role="group" aria-label="Try the shortcut" className="flex items-center gap-[0.4em]">
            <span className="mr-[0.3em] text-[0.9em] text-ink-2">Try it</span>
            {tryKeys.map((key) => (
              <button
                key={key.name}
                type="button"
                aria-label={`Press ${key.name}`}
                aria-pressed={held.includes(key.name)}
                onClick={() => press(key.name)}
                className={`grid h-[2em] min-w-[2em] cursor-pointer place-items-center rounded-[0.5em] font-mono shadow-hairline transition-colors ${held.includes(key.name) ? "bg-accent text-white" : "bg-canvas hover:bg-surface"}`}
              >
                {key.symbol}
              </button>
            ))}
          </span>
        }
      />
      <div aria-hidden className="h-full">
        <Later>
          <Panel
            p={scene}
            name="Built-in screenshot"
            pose="builtin"
            third="4"
            redacts={false}
            footer={
              <span className="flex items-center gap-[0.4em] text-[0.95em] text-ink-2">
                <SFIcon name="plus" className="size-[0.9em]" />
                <span className="font-mono font-semibold text-ink">{builtInScreenshot.clipboardKey}</span> to copy
              </span>
            }
          />
        </Later>
      </div>
    </div>
  );
}
