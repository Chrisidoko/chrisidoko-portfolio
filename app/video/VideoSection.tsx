import { display, mono } from "../fonts";

type Video = {
  id: string;
  title: string;
  description: string;
  meta: string;
  /** YouTube Shorts (9:16) */
  vertical?: boolean;
};

const featured: Video = {
  id: "kMMNVs74Z24",
  title: "Fedora Brings Us Together as One Community",
  description:
    "A short film celebrating the many people and cultures in the Fedora community, produced for Fedora Week of Diversity 2024 and published on the Fedora Project's official channel.",
  meta: "Community video · Fedora Project",
};

const reels: Video[] = [
  {
    id: "RzGWredFHdw",
    title: "Collecting dues from your WhatsApp or Telegram groups?",
    description:
      "Explainer reel showing group organisers how Neroo collects dues from their members. Designed and animated by me in Motion Studio, my code-driven motion-graphics toolkit.",
    meta: "Short-form video · Neroo",
    vertical: true,
  },
  {
    id: "Mkp6zU09iS4",
    title: "What does it cost to use Neroo?",
    description:
      "Explainer reel breaking down Neroo's fees in plain language. Designed and animated by me in Motion Studio.",
    meta: "Short-form video · Neroo",
    vertical: true,
  },
];

function Player({ video }: { video: Video }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 ${
        video.vertical ? "aspect-[9/16] w-full" : "aspect-video w-full"
      }`}
    >
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}`}
        title={video.title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}

function Caption({ video }: { video: Video }) {
  return (
    <div className="mt-4">
      <h3
        className={`${display.className} text-xl font-medium tracking-tight`}
      >
        {video.title}
      </h3>
      <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
        {video.description}
      </p>
      <p className={`${mono.className} mt-2 text-xs text-zinc-500`}>
        {video.meta}
      </p>
    </div>
  );
}

export default function VideoSection() {
  return (
    <section className="mt-32" aria-labelledby="video-heading">
      <h2
        id="video-heading"
        className={`${mono.className} text-sm tracking-[0.2em] text-zinc-500`}
      >
        VIDEO &amp; MOTION
      </h2>

      <div className="mt-6">
        <Player video={featured} />
        <Caption video={featured} />
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:max-w-2xl">
        {reels.map((video) => (
          <li key={video.id} className="mx-auto w-full max-w-[300px] sm:mx-0">
            <Player video={video} />
            <Caption video={video} />
          </li>
        ))}
      </ul>
    </section>
  );
}
