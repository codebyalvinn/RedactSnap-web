"use client";

import { useRef, useState } from "react";
import { Mosaic } from "@/components/mockups/Mosaic";
import { RedactText } from "@/components/mockups/RedactText";
import {
  copyText, currentCrop, initialOps, isWordCovered, page, rectFrom, styles, tools, wordId,
  type Op, type Point, type Rect, type RedactStyle, type ToolId,
} from "@/lib/sandbox/editor";

const percent = (rect: Rect) => ({ left: `${rect.x * 100}%`, top: `${rect.y * 100}%`, width: `${rect.w * 100}%`, height: `${rect.h * 100}%` });
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function Box({ rect, style }: { rect: Rect; style: RedactStyle }) {
  const look = style === "Solid Bar" ? "bg-[#262629]" : style === "Blur" ? "bg-white/30 backdrop-blur-[6px] outline-[1.5px] outline-redact outline-solid" : "";
  return <span className={`absolute overflow-hidden rounded-[3px] ${look}`} style={percent(rect)}>{style === "Pixelate" && <Mosaic columns={12} rows={3} />}</span>;
}

function Arrow({ from, to }: { from: Point; to: Point }) {
  return (
    <svg className="absolute inset-0 size-full overflow-visible">
      <defs>
        <marker id="sandbox-tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M1 1l7 4-7 4" fill="none" stroke="var(--color-redact)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <line x1={`${from.x * 100}%`} y1={`${from.y * 100}%`} x2={`${to.x * 100}%`} y2={`${to.y * 100}%`} stroke="var(--color-redact)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#sandbox-tip)" />
    </svg>
  );
}

/** A small working copy of the editor. State stays in this component; nothing reaches the real clipboard. */
export function EditorSandbox() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<ToolId>("text");
  const [style, setStyle] = useState<RedactStyle>("Blur");
  const [ops, setOps] = useState<readonly Op[]>(initialOps);
  const [drag, setDrag] = useState<{ from: Point; to: Point } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const draws = tool === "crop" || tool === "box" || tool === "arrow";
  const crop = currentCrop(ops);
  const zoom = Math.min(1 / crop.w, 1 / crop.h);
  const canUndo = ops.length > initialOps.length;

  const add = (op: Op) => {
    setOps((current) => [...current, op]);
    setCopied(null);
  };
  const undo = () => {
    if (!canUndo) return;
    setOps((current) => current.slice(0, -1));
    setCopied(null);
  };
  const commit = (from: Point, to: Point) => {
    if (tool === "arrow") add({ type: "arrow", from, to });
    if (tool === "box") add({ type: "box", rect: rectFrom(from, to), style });
    if (tool === "crop") add({ type: "crop", rect: rectFrom(from, to) });
  };

  /** Fractions of the page. The page’s box already includes the crop’s zoom. */
  const pointAt = (event: React.PointerEvent): Point => {
    const box = pageRef.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return { x: clamp((event.clientX - box.left) / box.width), y: clamp((event.clientY - box.top) / box.height) };
  };
  const placeOf = (id: string): Rect | null => {
    const box = pageRef.current?.getBoundingClientRect();
    const word = pageRef.current?.querySelector(`[data-word="${id}"]`)?.getBoundingClientRect();
    if (!box || !word) return null;
    return { x: (word.left - box.left) / box.width, y: (word.top - box.top) / box.height, w: word.width / box.width, h: word.height / box.height };
  };

  /** “Place one for me”, for keyboards and small screens: crop, cover the order number, or point at it. */
  const placeOne = () => {
    const order = placeOf(wordId(3, 1));
    if (!order) return;
    const right = order.x + order.w;
    const middle = order.y + order.h / 2;
    if (tool === "crop") commit({ x: 0, y: 0.1 }, { x: 0.9, y: 1 });
    if (tool === "box") commit({ x: order.x - 0.01, y: order.y - 0.01 }, { x: right + 0.01, y: order.y + order.h + 0.01 });
    if (tool === "arrow") commit({ x: Math.min(0.96, right + 0.22), y: middle - 0.14 }, { x: right + 0.03, y: middle });
  };

  const pick = (id: ToolId) => {
    setTool(id);
    setCopied(id === "copy" ? copyText(ops, placeOf) : null);
  };
  const nextStyle = () => setStyle((current) => styles[(styles.indexOf(current) + 1) % styles.length]);

  /** Same keys as the app, only while focus is inside the sandbox. */
  const onKeyDown = (event: React.KeyboardEvent) => {
    const key = event.key.toLowerCase();
    if ((event.metaKey || event.ctrlKey) && key === "z" && !event.shiftKey) {
      event.preventDefault();
      undo();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const match = tools.find((item) => item.key.toLowerCase() === key);
    if (!match) return;
    pick(match.id);
    if (event.shiftKey && match.id === "box") nextStyle();
  };

  const active = tools.find((item) => item.id === tool) ?? tools[0];
  const pill = "cursor-pointer rounded-pill px-3 py-1.5 text-callout font-semibold transition-colors disabled:cursor-default disabled:text-ink-3";

  return (
    <div role="group" aria-label="Editor sandbox" onKeyDown={onKeyDown} className="flex h-full flex-col overflow-hidden rounded-card bg-canvas shadow-window">
      <div role="toolbar" aria-label="Tools" className="flex flex-wrap items-center gap-1 border-b border-hairline p-2">
        {tools.map((item) => (
          <button key={item.id} type="button" aria-pressed={tool === item.id} aria-keyshortcuts={item.key} onClick={() => pick(item.id)} className={`${pill} ${tool === item.id ? "bg-accent text-white" : "hover:bg-surface-2"}`}>
            {item.name} <span aria-hidden className="ml-1 font-mono text-caption">{item.key}</span>
          </button>
        ))}
        <button type="button" onClick={undo} disabled={!canUndo} className={`${pill} ml-auto hover:bg-surface-2`}>Undo</button>
      </div>

      <div className="flex min-h-14 flex-wrap items-center gap-2 px-4 py-2 text-callout text-ink-2">
        <p className="mr-auto">{active.hint}</p>
        {tool === "box" && <button type="button" onClick={nextStyle} className={`${pill} shadow-hairline`}>Style: {style}</button>}
        {draws && (
          <button type="button" onClick={placeOne} className={`${pill} text-accent shadow-hairline`}>
            Place one for me
          </button>
        )}
      </div>

      <div className="relative flex-1 overflow-hidden bg-surface-2">
        <div
          ref={pageRef}
          onPointerDown={(event) => {
            if (!draws) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            const from = pointAt(event);
            setDrag({ from, to: from });
          }}
          onPointerMove={(event) => drag && setDrag({ from: drag.from, to: pointAt(event) })}
          onPointerUp={(event) => {
            // Read the release point itself: the last move may not have rendered yet.
            const to = pointAt(event);
            if (drag && Math.hypot(to.x - drag.from.x, to.y - drag.from.y) > 0.04) commit(drag.from, to);
            setDrag(null);
          }}
          onPointerCancel={() => setDrag(null)}
          className={`absolute inset-0 flex origin-top-left flex-col justify-center gap-4 bg-canvas px-6 font-mono text-callout transition-transform duration-300 select-none md:px-10 md:text-body ${draws ? "cursor-crosshair touch-none" : ""}`}
          style={{ transform: `scale(${zoom}) translate(${-crop.x * 100}%, ${-crop.y * 100}%)` }}
        >
          {page.map((words, line) => (
            <p key={line} className="flex flex-wrap gap-x-2">
              {words.map((word, index) => {
                const id = wordId(line, index);
                const covered = isWordCovered(ops, id);
                const look = `rounded-[4px] px-0.5 ${covered ? "outline-[1.5px] outline-redact outline-solid" : ""}`;
                const text = <RedactText text={word} redacted={covered} />;
                return tool === "text" ? (
                  <button key={id} data-word={id} type="button" aria-pressed={covered} aria-label={`Cover ${word}`} onClick={() => add({ type: "word", id })} className={`${look} cursor-pointer hover:bg-accent/15`}>
                    <span aria-hidden>{text}</span>
                  </button>
                ) : (
                  <span key={id} data-word={id} className={look}>{covered ? <span aria-hidden>{text}</span> : text}</span>
                );
              })}
            </p>
          ))}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {ops.map((op, i) => (op.type === "box" ? <Box key={i} rect={op.rect} style={op.style} /> : op.type === "arrow" ? <Arrow key={i} from={op.from} to={op.to} /> : null))}
            {drag && tool === "box" && <Box rect={rectFrom(drag.from, drag.to)} style={style} />}
            {drag && tool === "arrow" && <Arrow from={drag.from} to={drag.to} />}
            {drag && tool === "crop" && <span className="absolute border-2 border-accent bg-accent/10" style={percent(rectFrom(drag.from, drag.to))} />}
          </div>
        </div>
        <div role="status" className="pointer-events-none absolute right-3 bottom-3 left-3 md:left-auto md:w-72">
          {copied !== null && (
            <div className="glass rounded-hud p-4">
              <p className="text-callout font-semibold">What you’d paste</p>
              <p className="mt-1 font-mono text-caption whitespace-pre-line">{copied || "Nothing. Every word is covered."}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
