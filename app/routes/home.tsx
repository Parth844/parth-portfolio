import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { WebcamPixelGrid } from "../components/ui/webcam-pixel-grid";
import { WebcamPixelGridDemo } from "~/components/ui/WebcamPixelGridDemo";
import { BackgroundRippleEffect } from "~/components/ui/background-ripple-effect";
import { BackgroundRippleEffectDemo } from "~/components/ui/BackgroundRippleEffectDemo";
import { ThreeDCardDemo  } from "~/components/ui/ThreeDCardDemo";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <WebcamPixelGridDemo/>

      <section className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-wider text-white/60">
            Selected Work
          </p>

          <h1 className="text-5xl font-light leading-tight md:text-6xl">
            Projects that reflect
            <br />
            my design thinking.
          </h1>
        </div>

        {/* Projects grid will go here */}
        <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <ThreeDCardDemo />

          {/* Card 2 */}
          <ThreeDCardDemo />

        </div>
      </div>
      </section>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-t from-dark-purple-900 via-[#120b1f] to-[#000000]">
        <BackgroundRippleEffectDemo />
      </div>

      
    </main>
  )
}