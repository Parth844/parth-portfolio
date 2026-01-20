"use client";
import React from "react";
import { BackgroundRippleEffect } from "./background-ripple-effect";

export function BackgroundRippleEffectDemo() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <div className="mt-60 w-full">
        <h2 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-00 md:text-4xl lg:text-7xl dark:text-neutral-100">
          Hello, Manviii✨✨
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-xl text-center text-white/70">

            Manvi is a thoughtful and supportive person who brings positivity wherever she goes. She has a calm nature, a sharp mind, and a creative way of looking at things that makes conversations with her meaningful. Whether it’s helping others, sharing ideas, or simply being there when it matters, Manvi does everything with sincerity and confidence. Her ability to balance kindness with determination makes her someone people naturally trust and appreciate.
        </p>
      </div>
    </div>
  );
}
