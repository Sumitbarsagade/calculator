"use client";
import Link from "next/link";
import { TypewriterEffect } from "./ui/typewriter-effect";
//Your journey to a better life starts here
//Track your life, shape your future..
export function TypewriterEffectDemo() {
  const words = [
    {
      text: "Track",
    },
    {
      text: "your",
    },
    {
      text: "life,",
    },
    {
      text: "shape",
    },
     {
      text: "your",
    }, 
    
    {
      text: "future",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-[40rem] ">
      <p className="text-neutral-600 dark:text-neutral-200 text-base  mb-10">
     Track. Grow. Thrive with LifeTracker
      </p>
      <TypewriterEffect words={words} />
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 space-x-0 md:space-x-4 mt-10">
        <button className="w-40 h-10 rounded-xl bg-black border dark:border-white border-transparent text-white text-sm">
          Join now
        </button>
        <button className="w-40 h-10 rounded-xl bg-white text-black border border-black  text-sm">
          <Link href="/signup">Signup</Link>
         
        </button>
      </div>
    </div>
  );
}
