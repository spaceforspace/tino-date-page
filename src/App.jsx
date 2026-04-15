import { useMemo, useState } from "react";

export default function TinoDatePage() {
const [accepted, setAccepted] = useState(false);
const [declined, setDeclined] = useState(false);
const [screen, setScreen] = useState("home");

  const lore = [
  {
    title: "Exhibit A: not to brag, but friends say there's real husband material in making",
    text: "my friends are my fam and i care soo deeply bout people i love but i also love and respect atonomy so much",
  },
  {
    title: "Exhibit B: regional analysis",
    text: "sascha might turn full on opa mode next WiSe on and he needs his potsdam baddies",
  },
  {
    title: "tino like real cute",
    text: "smile. vibes. cuteness. ass. silliness yeess",
  },
];

const goofyPhotos = [
  { src: "/photos/1.jpg", emoji: "🦦", rotate: "-rotate-2" },
  { src: "/photos/2.jpg", emoji: "🐸", rotate: "rotate-1" },
  { src: "/photos/3.jpg", emoji: "🐥", rotate: "-rotate-1" },
  { src: "/photos/4.jpg", emoji: "🦊", rotate: "rotate-2" },
  { src: "/photos/5.jpg", emoji: "🐰", rotate: "-rotate-2" },
  { src: "/photos/6.jpg", emoji: "🐳", rotate: "rotate-1" },
  { src: "/photos/7.jpg", emoji: "🐯", rotate: "-rotate-1" },
  { src: "/photos/8.jpg", emoji: "🐣", rotate: "rotate-2" },
];

  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 5.1) % 84)}%`,
        delay: `${(i % 6) * 0.35}s`,
        duration: `${3.8 + (i % 5) * 0.45}s`,
        size: i % 3 === 0 ? "text-2xl" : i % 3 === 1 ? "text-lg" : "text-xl",
      })),
    []
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-50 via-rose-50 to-stone-100 text-zinc-800">
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(0.9); opacity: 0; }
          15% { opacity: 0.9; }
          100% { transform: translateY(-120vh) scale(1.15); opacity: 0; }
        }
        @keyframes popIn {
          0% { transform: scale(0.92); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {accepted && (
        <>
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className={`pointer-events-none absolute bottom-0 z-20 ${heart.size}`}
              style={{
                left: heart.left,
                animation: `floatUp ${heart.duration} ease-in forwards`,
                animationDelay: heart.delay,
              }}
            >
              💖
            </div>
          ))}


          <div className="fixed inset-0 z-30 flex items-center justify-center bg-zinc-900/45 px-6 backdrop-blur-sm">
            <div
              className="w-full max-w-xl rounded-[2rem] border border-rose-200 bg-white p-8 text-center shadow-2xl"
              style={{ animation: "popIn 220ms ease-out" }}
            >
              <div className="text-5xl">💌✨</div>
              <h2 className="mt-4 text-3xl font-semibold text-zinc-900 md:text-4xl">
                damn did that really work aghagahg?!!! hihihi
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-600">
                okay wow. this by far the most sophisticated first date roadmap payed off wow!!
              </p>
              <p className="mt-3 leading-7 text-zinc-600">
                if you actually pressed this, then hi!! and i’m blushing Tinoo. let’s be cute in potsdam soon.
              </p>
<button
  onClick={() =>
    window.location.href =
      "mailto:inizovcev111@gmail.com?subject=You%20lucky%20menace&body=Hi%20Sascha,%0A%0Aokay%20fine.%20This%20insane%20webpage%20worked.%20When%20are%20you%20free%20for%20Potsdam%3F%0A%0ATino"
  }
  className="mt-6 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
>
  let sascha know how lucky he is
</button>
            </div>
          </div>
        </>
      )}

        {declined && (
  <div className="fixed inset-0 z-30 flex items-center justify-center bg-zinc-900/45 px-6 backdrop-blur-sm">
    <div
      className="w-full max-w-xl rounded-[2rem] border border-zinc-200 bg-white p-8 text-center shadow-2xl"
      style={{ animation: "popIn 220ms ease-out" }}
    >
      <div className="text-5xl">🫶🌷</div>
      <h2 className="mt-4 text-3xl font-semibold text-zinc-900 md:text-4xl">
        okay, fair enough
      </h2>
      <p className="mt-4 text-lg leading-8 text-zinc-600">
        well it’s obvi a bummer, but i genuinely wish you all the best, Tinoo!!
      </p>
      <p className="mt-3 leading-7 text-zinc-600">
        and thank you for our lovely chat 💌
      </p>

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={() =>
            window.open(
              "https://youtube.com/playlist?list=OLAK5uy_mx0oeWcA5YOP1t0hquKo89FzVm52n51oA&si=zQx1hBb1LuSuj1Xs",
              "_blank"
            )
          }
          className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
        >
          this fag life — one last gift
        </button>

        <button
          onClick={() => setDeclined(false)}
          className="rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:-translate-y-0.5"
        >
          close
        </button>
      </div>
    </div>
  </div>
)}

      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-10 md:px-10 md:py-16">
        {screen === "home" && (
          <section
            className="w-full rounded-3xl border border-amber-100 bg-white/90 p-8 shadow-xl backdrop-blur md:p-12"
            style={{ animation: "popIn 220ms ease-out" }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-rose-200 bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700">
              a very delulu but heartfelt date invite by sascha for tino
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
              Tinooo,
              <span className="mt-2 block text-rose-600">
                hi!! I made you a webpage hehehe :)
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 md:text-xl">
              ik semester started and es geht wiirklich viel ab, and the last thing i want is to pile on extra pressure onn you. yet idk there's smth :) i find you cool in a way that feels both rare and suspiciously attractive, and i'd very much enjoy taking you (being taken by you more realistically) on a cozy potsdam date 💫🌟
            </p>

            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 md:text-lg">
              p.s.: ofc i realise how highkey obsessive this may come across, yet i promise i ain’t ever made anyone a webpage before!!! and tbh i giggled real bad making this, so yolo?)
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => setScreen("evidence")}
                className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
              >
                inspect the evidence
              </button>
              <button
                onClick={() => setScreen("heart")}
                className="rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:-translate-y-0.5"
              >
                okay but be serious for a sec
              </button>
            </div>
          </section>
        )}

        {screen === "evidence" && (
          <section
            className="w-full rounded-3xl border border-stone-200 bg-white/90 p-8 shadow-xl md:p-12"
            style={{ animation: "popIn 220ms ease-out" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center rounded-full border border-rose-200 bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700">
                  the official sascha v. tino case file
                </div>
                <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                  compiled evidence
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500 md:text-base">
                  compiled with criminal silliness reasons to go on a date w sascha 👁👅👁
                </p>
              </div>
              <button
                onClick={() => setScreen("home")}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:-translate-y-0.5"
              >
                back to first page
              </button>
            </div>

            <div className="mt-8 grid gap-4">
              {lore.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5 shadow-sm"
                >
                  <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-rose-500">
                    {item.title}
                  </div>
                  <p className="text-base leading-7 text-zinc-700">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-amber-100 bg-amber-50/90 p-6 shadow-lg">
              <h3 className="text-2xl font-semibold">visuals lol</h3>
              <p className="mt-4 max-w-3xl leading-7 text-zinc-700">
                no präsi without pics, so here we gooo selling myself
              </p>

              <div className="relative mt-6">
                <div className="pointer-events-none absolute -left-2 -top-3 text-2xl">🐶</div>
                <div className="pointer-events-none absolute -right-1 top-5 text-2xl">🫧</div>
                <div className="pointer-events-none absolute bottom-4 left-8 text-xl">🦋</div>
                <div className="pointer-events-none absolute bottom-2 right-10 text-2xl">🐣</div>

                <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  {goofyPhotos.map((photo, index) => (
                    <div
                      key={index}
                      className={`group relative h-72 w-[15.5rem] shrink-0 snap-center overflow-hidden rounded-[2.25rem] border border-white/80 bg-white p-2 shadow-md transition hover:-translate-y-1 hover:shadow-xl ${photo.rotate} ${index % 3 === 0 ? "mt-4" : index % 3 === 1 ? "mt-10" : "mt-1"}`}
                    >
                      <div className="pointer-events-none absolute left-3 top-2 z-10 text-2xl drop-shadow-sm transition group-hover:-translate-y-1">
                        {photo.emoji}
                      </div>
                      <div className="pointer-events-none absolute bottom-2 right-3 z-10 text-xl opacity-90 drop-shadow-sm transition group-hover:translate-y-1">
                        ✨
                      </div>
                      <img
                        src={photo.src}
                        alt="goofy sascha photo"
                        className="h-full w-full rounded-[1.75rem] object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => setScreen("heart")}
                className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5"
              >
                okay now be serious
              </button>
            </div>
          </section>
        )}

        {screen === "heart" && (
          <section
            className="w-full rounded-3xl border border-zinc-200 bg-zinc-900 p-8 text-white shadow-xl md:p-12"
            style={{ animation: "popIn 220ms ease-out" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium text-rose-200">
                okay but actually
              </div>
              <button
                onClick={() => setScreen("home")}
                className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5"
              >
                back to first page
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
              <div>
                <h2 className="text-3xl font-semibold md:text-4xl">
                 okay okay lets get to the matter
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-zinc-300">
                  i find you very attractive and there's smth in me just naturally rooting for you and ig that feeling is worth following
                </p>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-medium uppercase tracking-wide text-rose-200">
                    date idea
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    being gay together in potsdam, sun and yolo chill, me finding out you're even cooler in person
                  </p>
                  <p className="mt-3 leading-7 text-zinc-300">
                    semester started real busy this time, and it seems like we both cannot do this sunday, but i mean i found a few evening to compile this silly webpage just to ask you out lool, so i could totally make it work sometime soon if you'd be diva up
                  </p>
                </div>

              </div>

              <div className="grid gap-3">
                  <p className="text-sm font-medium uppercase tracking-wide text-rose-200">
                  sooo Tinooo, would you go out on a date with me?
                </p>
                <button
                  onClick={() => setAccepted(true)}
                  className="rounded-2xl bg-white px-5 py-4 text-left text-zinc-900 shadow-lg transition hover:-translate-y-0.5 hover:scale-[1.01]"
                >
                  <div className="text-sm text-zinc-500">Option A</div>
                  <div className="text-lg font-semibold">Accept date 💌</div>
                </button>
<button
  onClick={() => setDeclined(true)}
  className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-left backdrop-blur transition hover:-translate-y-0.5"
>
  <div className="text-sm text-zinc-300">Option B</div>
  <div className="text-lg font-semibold">
    Gotta politely decline (bummer option)
  </div>
</button>

              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
