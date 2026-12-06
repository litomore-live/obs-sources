import { createRoot } from "react-dom/client";
import "./style.css";

function Announcement() {
  return (
    <main className="p-3 font-sans text-ink">
      <article className="w-fit max-w-full overflow-hidden rounded-lg border-[3px] border-ink bg-paper shadow-[4px_4px_0_var(--color-ink)]">
        <header className="flex items-center gap-3 border-b-[3px] border-ink bg-lavender px-5 py-2">
          <span
            aria-hidden="true"
            className="size-3 shrink-0 border-2 border-ink bg-mint"
          />
          <h1 className="text-lg font-bold">直播公告</h1>
        </header>
        <p className="px-5 py-4 text-3xl leading-snug font-bold wrap-anywhere whitespace-pre-wrap">
          直播间支持自选语音播报的音色
          <br />见{" "}
          <a href="https://litomore.live" className="text-blue-500 underline">
            litomore.live
          </a>
        </p>
      </article>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Announcement />);
