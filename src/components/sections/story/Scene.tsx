import { SceneVisual } from "@/components/sections/story/SceneVisual";
import { StoryScene } from "@/components/sections/story/StoryScene";
import type { VisualName } from "@/components/sections/story/visuals";

type SceneProps = {
  id: string;
  pin: number;
  visual: VisualName;
  title: string;
  /** One or two sentences under the title. Server-rendered, so it is there without JavaScript. */
  body: React.ReactNode;
  /** What the drawing shows, for screen readers. */
  summary: string;
  /** stack = text above, left/right = the side the text sits on. */
  text?: "stack" | "left" | "right";
  /** Fine print: sources and caveats. */
  note?: React.ReactNode;
  children?: React.ReactNode;
};

/** Text plus drawing, pinned together. */
export function Scene({ id, pin, visual, title, body, summary, text = "stack", note, children }: SceneProps) {
  const stack = text === "stack";
  return (
    <StoryScene id={id} pin={pin} className="py-16 story:pt-20 story:pb-4">
      <div
        className={`mx-auto max-w-[1240px] px-6 story:flex story:h-full story:justify-center ${stack ? "story:flex-col" : "story:items-center story:gap-10 story-full:gap-16"}`}
        style={{ "--chrome": stack ? "19rem" : "7rem" } as React.CSSProperties}
      >
        <div className={stack ? "mx-auto max-w-[72ch] text-center" : `story:w-[19rem] story:shrink-0 story-full:w-[22rem] ${text === "right" ? "story:order-2" : ""}`}>
          <h2 className={`${stack ? "story-full:whitespace-nowrap" : "text-balance"} text-title story-full:text-headline story:[@media(max-height:780px)]:text-title`}>{title}</h2>
          <p className="mt-3 text-body text-pretty text-ink-2">{body}</p>
          {note && <p className="mt-2 text-caption text-ink-2">{note}</p>}
          <p className="sr-only">{summary}</p>
          {children}
        </div>
        <div className={`mt-8 min-w-0 pb-14 story:pb-0 ${stack ? "" : "story:mt-0 story:flex-1"}`}>
          <SceneVisual name={visual} />
        </div>
      </div>
    </StoryScene>
  );
}
