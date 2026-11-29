export default function Features() {
  return (
    <main className="h-[90vh] w-full flex items-center p-8 lg:px-20 bg-white">
      <div className="max-w-8xl h-full w-full flex flex-col items-start justify-between">
        <div className="w-full h-1/3 flex flex-col items-center justify-center">
          <h1 className="text-red-500 text-lg font-semibold">
            WHAT CAN YOU DO WITH MORIJA
          </h1>
          <h1 className="text-4xl text-black font-bold tracking-sm">
            Everything you learn in one place.
          </h1>
          <h1 className="text-2xl text-gray-500 tex-base font-md tracking-sm">
            Build your japanese knowledge one word, one sentence, and one lesson
            at a time.
          </h1>
        </div>

        <div className="w-full h-3/4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="group relative isolate overflow-hidden rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />

            <span className="text-sm font-semibold text-red-500">
              01 / VOCABULARY
            </span>

            <h1 className="text-xl font-semibold text-gray-900">
              Vocabulary Collection
            </h1>

            <p className="text-sm leading-7 text-gray-500">
              Save and organize Japanese vocabulary in your personal library.
              Keep kanji, kana, romaji, meanings, and example sentences together
              so you can easily revisit what you've learned.
            </p>

            <div className="mt-auto pt-4 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-red-500">
              Build your vocabulary →
            </div>
          </div>

          <div className="group relative isolate overflow-hidden rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />

            <span className="text-sm font-semibold text-red-500">
              02 / GRAMMAR
            </span>

            <h1 className="text-xl font-semibold text-gray-900">
              Grammar Collection
            </h1>

            <p className="text-sm leading-7 text-gray-500">
              Keep track of Japanese grammar patterns, particles, and
              conjugations. Add your own explanations and examples to build a
              grammar reference you can study anytime.
            </p>

            <div className="mt-auto pt-4 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-red-500">
              Master Japanese grammar →
            </div>
          </div>

          <div className="group relative isolate overflow-hidden rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="absolute -z-10 w-40 h-40 rounded-full bg-red-500 opacity-0 scale-0 transition-all duration-700 ease-out group-hover:scale-[5] group-hover:opacity-[0.06] group-hover:top-1/2 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2" />

            <span className="text-sm font-semibold text-red-500">
              03 / PRACTICE
            </span>

            <h1 className="text-xl font-semibold text-gray-900">
              Sentence Builder
            </h1>

            <p className="text-sm leading-7 text-gray-500">
              Put your vocabulary and grammar into practice. Create your own
              Japanese sentences using the words and grammar patterns you've
              collected along your learning journey.
            </p>

            <div className="mt-auto pt-4 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-red-500">
              Start building sentences →
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
