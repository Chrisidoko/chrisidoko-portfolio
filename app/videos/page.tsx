import Link from "next/link";
import type { Metadata } from "next";
import { display } from "../fonts";
import VideoGallery from "./VideoGallery";

export const metadata: Metadata = {
  title: "Video & Motion · Chris Idoko",
  description:
    "Community videos and explainer reels I produced, designed and animated.",
};

export default function VideosPage() {
  return (
    <div className="flex flex-1 flex-col bg-white font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-4xl px-6 pb-24 pt-10 sm:px-10">
        <Link
          href="/#collections-heading"
          className="inline-flex rounded-full bg-zinc-100 px-5 py-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f5cf2] dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← Back
        </Link>

        <h1
          className={`${display.className} mt-14 text-5xl font-extrabold tracking-tight sm:text-6xl`}
        >
          Video &amp; Motion
        </h1>
        <p className="mt-6 text-xl leading-8 text-zinc-600 dark:text-zinc-400">
          Community films and explainer reels I produced, designed and animated.
        </p>

        <VideoGallery />
      </main>
    </div>
  );
}
