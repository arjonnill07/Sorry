import { useRef, useState } from "react";

const HOLDS = [
  "তোমাকে মাথা নত করতে দিবো না।",
  "প্রতিদিন নতুন করে তোমাকে শিখব।",
  "তোমার আনন্দ আগলে রাখব।",
];

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBengaliNumber(value: number) {
  return String(value).replace(/[0-9]/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

export function LetterPage() {
  const [open, setOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function openLetter() {
    setOpen(true);
    window.setTimeout(() => {
      headingRef.current?.focus();
    }, 40);
  }

  if (!open) {
    return (
      <main className="opening-page letter-rise relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-10 font-bengali">
        <div className="opening-glow" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <h1 className="opening-name text-balance text-paper">প্রিয় ঈশ্বরী</h1>
          <figure className="opening-portrait mt-7">
            <img src="/lokkhi.jpeg" alt="লক্ষ্মী" />
            <span aria-hidden="true" />
          </figure>
          <div className="opening-heart mt-5" aria-hidden="true">
            <span />
            <b>♡</b>
            <span />
          </div>
          <button
            type="button"
            onClick={openLetter}
            className="opening-button mt-10 min-h-12 rounded-full px-8 text-base text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            শোনো
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 py-10 font-bengali sm:px-6 sm:py-16">
      <article className="letter-sheet letter-rise relative rounded-sheet px-6 py-10 text-ink shadow-sheet sm:px-10 sm:py-14">
        <p className="text-sm text-mute">প্রিয় লক্ষ্মী</p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 text-5xl leading-tight font-medium text-balance outline-none sm:text-6xl"
        >
          জানো পূর্ণা,
        </h1>

        <div className="mt-8 space-y-5 text-lg leading-loose text-pretty">
          <p>তুমি যখন শুনতে চাইলে ওইদিন — আমার প্রিয় ফুল কী?</p>
          <figure className="letter-memory">
            <div className="letter-memory-frame">
              <img src="/lokkhi.jpeg" alt="লক্ষ্মী" />
            </div>
          </figure>
          <p>
            আমি না অনেক ভাবলাম। মানুষ প্রিয় ফুল কোনটাকে বলে? যেটা দেখলে তার মন ভালো হয়।
            যেটা কেউ তাকে দিলে তার আনন্দ হয়। যে ফুলের গন্ধে তার পৃথিবীর চারপাশটা কিছু
            মুহূর্তের জন্য হলেও অন্যরকম লাগে। যেটা অন্য সব ফুল থেকে আলাদা — অনুভূতিটা
            আলাদা।
          </p>
          <p>
            আমি যখনই ভাবলাম কোন ফুলটা দেখলে আমার আনন্দ হয়… গাছভর্তি কৃষ্ণচূড়া, জারুল,
            কিংবা বাগানবিলাস। তার চেয়ে আগে ভেসে ওঠে তোমার মুখ। চোখে। বুকে। আমার আনন্দ হয়।
          </p>
          <p>যখন প্রিয় ঘ্রাণের কথা ভাবি, বুকের ভেতর তোমার ঘ্রাণের তৃষ্ণা পাই।</p>
          <p>
            আমি তোমার বাইরে গিয়ে আর ভাবতে পারি না। একের পর এক তুমি, তোমার স্মৃতি, আর
            তোমার প্রতি মুগ্ধতা ভেসে আসতে থাকে। আমি মন্ত্রমুগ্ধ হই।
          </p>
          <p>
            তুমি যখন আমাকে জিজ্ঞেস করলে, “তুমি কোন ফুল?” — আমার চোখে ভাসলো শুধু তুমি।
            আর রঙের কথা ভাবতে গিয়ে দেখলাম সাজানো বিস্তীর্ণ এক মাঠ। কত রঙের ফুল, বাহারি
            তার রং, আর প্রজাপতি। কোথাও কোথাও ঠায় দাঁড়িয়ে জারুল, কৃষ্ণচূড়া, আর চেরি
            ব্লসম।
          </p>
          <p>
            আমার কাছে পৃথিবীর সবচেয়ে সুন্দর তুমি, লক্ষ্মী। প্রিয় তুমি। যার উপস্থিতিতে,
            অনুপস্থিতিতেও, আমার সবটা জুড়ে শুধু মুগ্ধতা থাকে।
          </p>
        </div>

        <blockquote className="mt-8 border-l-2 border-rose pl-4">
          <p className="text-2xl leading-loose text-ink">
            তুমি শতরূপা। তুমি শ্রেষ্ঠা। অনন্ত তোমার মুগ্ধতা।
          </p>
        </blockquote>

        <div className="mt-8 space-y-5 text-lg leading-loose text-pretty">
          <p>
            লক্ষ্মী, আমি তোমার ভালোবাসা বুঝি। তোমার মায়া, তোমার অভিমান — সবকিছু আমার
            জানতে ইচ্ছে করে। তুমি বললে, আমার কাছে ওটুকুও আশীর্বাদ। পূর্ণতা। তোমার
            ভালোবাসা।
          </p>
          <p>
            প্রিয় লক্ষ্মী, তুমি তো আমাকে অলি বলে ডাকো। তোমার জবাফুল বলো। আমি যখন বলি,
            আমি তোমার কাছে পৌঁছতে পারছি না — এর মানে এই নয় যে তুমি আমাকে দূরে সরিয়ে
            দিচ্ছো।
          </p>
          <p className="text-2xl leading-loose font-medium">
            ওটা আমার আবদার। আমাকে আরো কাছে নাও। হাতটা আরো শক্ত করে ধরো। আরো অধিকার
            নিয়ে, তোমার করে নাও।
          </p>
        </div>

        <div className="mt-8 space-y-5 border-t border-ink/10 pt-8 text-lg leading-loose text-pretty">
          <p>
            লক্ষ্মী, আমার কাছে সবচেয়ে বড় তোমার খুশি। তোমার আত্মসম্মান। তোমার গর্ব।
            তোমার ভালোবাসা।
          </p>
          <p>আমার সবচেয়ে বড় ভয় — জীবনে তোমাকে আঘাত করা। তোমাকে কষ্ট দেওয়া।</p>
          <p>তোমার অথর্ব অলি আমি। ভয়ে ভয়ে সেই আঘাতটাই করে ফেলি।</p>
        </div>

        <div className="mt-8 space-y-5 text-lg leading-loose text-pretty">
          <p>আমি না প্রতিদিন নতুন করে তোমাকে, তোমার ভালোবাসাকে আবিষ্কার করি। মুগ্ধ হই।</p>
          <p>আমার আরো বেশি করে তোমাকে শিখতে ইচ্ছে করে।</p>
          <p>
            আমি মুগ্ধ হই… একটা মানুষ কী করে এত সূক্ষ্ম করে জীবনের সবকিছু বোধ করতে পারে,
            ভালোবাসতে পারে, আবেগ আর মায়ায় জড়াতে পারে।
          </p>
          <p>
            লক্ষ্মী… আমি তোমাকে ঠিক করে বলতে পারি না। কিন্তু আমার তোমার কাছে নিঃশর্ত ক্ষমা
            চাইতে ইচ্ছে করে। আবার সাথে অধিকার নিয়ে বলতেও ইচ্ছে করে —
          </p>
        </div>

        <blockquote className="mt-8 border-l-2 border-rose pl-4">
          <p className="text-sm text-mute">প্রিয় দেবী,</p>
          <p className="mt-2 text-2xl leading-loose">
            আমি তো তোমারই। তুমি আমাকে সুযোগ দাও। আমি আর তোমাকে আঘাত পেতে দিবো না। আমি আগলে রাখবো তোমাকে, তোমার আনন্দ।
          </p>
        </blockquote>

        <ol className="mt-8 space-y-4">
          {HOLDS.map((line, index) => (
            <li key={line} className="grid grid-cols-[2.75rem_1fr] gap-2 text-lg leading-loose">
              <span className="font-display text-rose tabular-nums">
                {toBengaliNumber(index + 1).padStart(2, "০")}
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 space-y-5 text-lg leading-loose text-pretty">
          <p>সাথে থাকে অনুতাপ, কষ্ট, আর ভয়।</p>
          <p>অনুতাপ আর কষ্টটা — নিজের ভালোবাসাকে আগলে রাখতে না পারার থেকে।</p>
          <p>আর ভয়টা… আমার দেবীর মনে কষ্ট রেখে, দূরে সরে যাওয়ার।</p>
          <p className="text-2xl leading-loose font-medium">আমাকে ক্ষমা করে দিবা, লক্ষ্মী?</p>
          <p>
            আমি তোমাকে ভালোবাসি, লক্ষ্মী। ভালোবাসি তোমার পূর্ণ অস্তিত্ব, তোমার সব
            অনুভূতি আর প্রকাশ।
          </p>
          <p className="text-2xl leading-loose font-medium">
            আমাকে এভাবেই ভালোবাসবা, লক্ষ্মী? আমাকে তোমাকে ভালোবাসতে দিবা, পূর্ণা, আমৃত্যু?
          </p>
        </div>

        <button
          type="button"
          aria-label="চিঠিটা বন্ধ করো"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0 });
          }}
          className="mt-10 min-h-11 text-base text-mute underline decoration-ink/20 underline-offset-4"
        >
          তোমাকে ভালোবাসি, আমার ঈশ্বরী
        </button>
      </article>
    </main>
  );
}
