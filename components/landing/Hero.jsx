import Image from "next/image";

export default function Hero() {
  return (
    <main className="min-h-screen w-full bg-[#171717] flex items-center lg:px-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-23">
        {/* Hero Illustration */}
        <div className="flex justify-center items-center order-2 md:order-1">
          <Image
            src="/Hero.svg"
            alt="Japanese learning illustration"
            width={600}
            height={500}
            priority
            className="w-full max-w-[550px] h-auto object-contain"
          />
        </div>

        {/* Hero Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2">
          <span className="mb-5 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm font-semibold border border-red-500/20">
            Your Japanese learning companion
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Learn Japanese,
            <span className="text-red-500"> your way.</span>
          </h1>

          <p className="mt-6 text-gray-400 text-base md:text-lg leading-relaxed max-w-lg">
            Save new vocabulary, organize grammar notes, and practice everyday
            conversations. Everything you learn, all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20">
              Get Started
            </button>

            <button className="px-7 py-3.5 border border-white/10 hover:border-red-500/50 hover:bg-white/5 text-gray-300 rounded-xl font-semibold transition-all duration-300">
              Explore Features
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Learn at your own pace. One word at a time.
          </p>
        </div>
      </div>
    </main>
  );
}
