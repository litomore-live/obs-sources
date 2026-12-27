import { createRoot } from "react-dom/client";
import radio from "./assets/radio.svg";
import raycast from "./assets/raycast.svg";
import shields from "./assets/shieldsdotio.svg";
import simpleIcons from "./assets/simpleicons.svg";
import speech from "./assets/speech.svg";
import "./style.css";

const affiliations = [
  {
    name: "Simple Icons",
    icon: simpleIcons,
    role: "核心成员",
    accent: "decoration-mint",
  },
  {
    name: "Shields.io",
    icon: shields,
    role: "核心成员",
    accent: "decoration-yellow",
  },
  {
    name: "Raycast",
    icon: raycast,
    role: "官方大使",
    accent: "decoration-pink",
  },
];

function Announcement() {
  return (
    <main className="max-w-[500px] p-2 font-sans text-[1.625rem] leading-tight text-ink min-[500px]:pl-4">
      <article className="overflow-hidden rounded-xl border-2 border-ink bg-white shadow-[0.25rem_0.25rem_0_var(--color-ink)]">
        <header className="flex items-center gap-2.5 border-b-2 border-ink bg-lavender px-5 py-2">
          <img src={speech} alt="" className="w-8" />
          <h1 className="font-bold">直播公告</h1>
          <div aria-hidden="true" className="ml-auto flex gap-1.5">
            <span className="size-3.5 rounded-full border-2 border-ink bg-pink" />
            <span className="size-3.5 rounded-full border-2 border-ink bg-yellow" />
            <span className="size-3.5 rounded-full border-2 border-ink bg-mint" />
          </div>
        </header>
        <section className="px-5 py-2.5">
          <h2 className="mb-2 text-2xl font-semibold">以下是我参与的项目</h2>
          <dl className="grid gap-2">
            {affiliations.map(({ name, icon, role, accent }) => (
              <div key={name} className="flex items-center gap-3">
                <dt className="flex items-center gap-3">
                  <img src={icon} alt="" className="size-8" />
                  <strong className={accent}>{name}</strong>
                </dt>
                <dd className="flex grow items-center gap-3 text-2xl font-semibold before:grow before:border-t-[0.125em] before:border-dotted before:border-lavender">
                  {role}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <footer className="flex items-center gap-4 border-t-2 border-lavender bg-paper px-5 py-2.5">
          <img src={radio} alt="" className="w-18" />
          <p className="text-2xl leading-snug font-medium">
            直播间语音播报可自选音色
            <br />详见{" "}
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
