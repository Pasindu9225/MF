import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Art Display | Middle Finger",
  description: "A premium digital display of the requested artwork.",
};

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-black selection:bg-purple-500/30">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="z-10 flex flex-col items-center gap-12 p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 sm:text-6xl md:text-7xl">
          </h1>
          <p className="text-zinc-500 tracking-widest text-sm uppercase font-light">
            middle_finger.jpg
          </p>
        </div>

        <div className="group relative rounded-3xl border border-white/10 bg-zinc-900/30 p-2 backdrop-blur-xl transition-all duration-700 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/10">
          <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-10" />
            <Image
              src="/middle_finger.jpg"
              alt="Middle Finger Artwork"
              width={800}
              height={1000}
              className="h-auto w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
              priority
            />
          </div>

          {/* Decorative Corner Accents */}
          <div className="absolute -top-[1px] -left-[1px] h-8 w-8 border-t border-l border-purple-500/50 rounded-tl-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute -bottom-[1px] -right-[1px] h-8 w-8 border-b border-r border-blue-500/50 rounded-br-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      </div>
    </main>
  );
}
