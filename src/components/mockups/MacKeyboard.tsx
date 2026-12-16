import { m, useTransform, type MotionValue } from "motion/react";
import { keys, type KeyId, type KeyShape } from "@/lib/keyboardLayout";

const labels: Partial<Record<KeyId, [symbol: string, name: string]>> = {
  tab: ["⇥", "tab"],
  caps: ["⇪", "caps"],
  shift: ["⇧", "shift"],
  fn: ["", "fn"],
  control: ["⌃", "control"],
  option: ["⌥", "option"],
  command: ["⌘", "command"],
  space: ["", ""],
};

function KeyLabel({ id }: { id: KeyId }) {
  const special = labels[id];
  if (!special) return <span className="text-[0.36em] font-medium">{id}</span>;
  return (
    <span className="flex flex-col items-center leading-none">
      {special[0] && <span className="text-[0.36em]">{special[0]}</span>}
      <span className="mt-[0.3em] text-[0.18em]">{special[1]}</span>
    </span>
  );
}

const face = "absolute inset-0 flex items-center justify-center rounded-[0.16em]";

function PressedKey({ shape, press }: { shape: KeyShape; press: MotionValue<number> }) {
  const y = useTransform(press, [0, 1], ["0em", "0.06em"]);
  return (
    <m.span className="absolute inset-0" style={{ y }}>
      <span className={`${face} bg-canvas text-ink shadow-hairline`}>
        <KeyLabel id={shape.id} />
      </span>
      <m.span className={`${face} bg-accent text-white`} style={{ opacity: press }}>
        <KeyLabel id={shape.id} />
      </m.span>
    </m.span>
  );
}

/** Left half of a MacBook keyboard. One em is one key, so the parent’s font size sets the scale. */
export function MacKeyboard({ pressed }: { pressed: Partial<Record<KeyId, MotionValue<number>>> }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[0.3em] bg-[#dfe2e9] shadow-window">
      {keys.map((shape) => {
        const press = pressed[shape.id];
        return (
          <span
            key={shape.id}
            className="absolute rounded-[0.16em] bg-[#b9bec9]"
            style={{ left: `${shape.x + 0.2}em`, top: `${shape.y + 0.2}em`, width: `${shape.w - 0.1}em`, height: "0.94em" }}
          >
            <span className="absolute inset-x-0 top-0 h-[0.88em]">
              {press ? (
                <PressedKey shape={shape} press={press} />
              ) : (
                <span className={`${face} bg-canvas text-ink-2`}>
                  <KeyLabel id={shape.id} />
                </span>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
