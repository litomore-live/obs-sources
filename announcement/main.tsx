import { createRoot } from "react-dom/client";
import radio from "./assets/radio.svg";
import speech from "./assets/speech.svg";
import "./style.css";

function Announcement() {
  return (
    <main className="p-3 font-sans text-[clamp(1.125rem,4vw,1.375rem)] leading-normal text-ink">
      <article className="w-fit max-w-full overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-[4px_4px_0_var(--color-ink)]">
        <header className="flex items-center gap-2 border-b-2 border-ink bg-lavender px-4 py-2.5">
          <img src={speech} alt="" width="28" height="24" />
          <h1 className="leading-tight font-bold">直播公告</h1>
          <div aria-hidden="true" className="ml-auto flex gap-1.5">
            <span className="size-3 rounded-full border-2 border-ink bg-pink" />
            <span className="size-3 rounded-full border-2 border-ink bg-yellow" />
            <span className="size-3 rounded-full border-2 border-ink bg-mint" />
          </div>
        </header>
        <p className="p-4 font-medium text-balance">
          我是 <strong className="decoration-mint">Simple Icons</strong> 和{" "}
          <strong className="decoration-yellow">Shields.io</strong> 的核心成员，
          <br />
          也是 <strong className="decoration-pink">Raycast</strong> 官方大使。
        </p>
        <footer className="flex items-center gap-4 border-t border-lavender bg-paper px-4 py-3">
          <img
            src={radio}
            alt=""
            width="60"
            height="36"
            className="shrink-0 max-[400px]:hidden"
          />
          <p className="font-medium text-balance">
            直播间支持自选语音播报的音色
            <br />见{" "}
            <a
              href="https://litomore.live"
              className="font-bold text-violet underline decoration-2 underline-offset-4 hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-4"
            >
              litomore.live
            </a>
          </p>
        </footer>
      </article>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Announcement />);
