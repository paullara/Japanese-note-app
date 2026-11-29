import Image from "next/image";

export default function Hero() {
  return (
    <main className="min-h-screen w-full bg-white flex items-center lg:px-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-23">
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

        <div className="flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2">
          <span className="mb-5 px-4 py-2 rounded-full bg-red-50 text-red-500 text-sm font-semibold">
            Your Japanese learning companion
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            Learn Japanese,
            <span className="text-red-500"> your way.</span>
          </h1>

          <p className="mt-6 text-gray-500 text-base md:text-lg leading-relaxed max-w-lg">
            Save new vocabulary, organize grammar notes, and practice everyday
            conversations. Everything you learn, all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="px-7 py-3.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors">
              Get Started
            </button>

            <button className="px-7 py-3.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-semibold transition-colors">
              Explore Features
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            Learn at your own pace. One word at a time.
          </p>
        </div>
      </div>
    </main>
  );
}
