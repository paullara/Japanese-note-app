import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full h-20 bg-white flex items-center justify-between px-6 md:px-12 lg:px-10">
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/morija.svg"
          alt="MORIJA Logo"
          width={45}
          height={45}
          priority
          className="rounded-full"
        />

        <p className="text-black font-md text-lg tracking-wide">
          𝕸<span className="text-red-600">𝖔𝖗</span>𝖎𝖏
          <span className="text-red-600">𝖆</span>
        </p>
      </Link>

      <div className="flex items-center gap-5 md:gap-8">
        <Link
          href="/login"
          className="text-gray-700 text-sm md:text-base font-medium hover:text-red-600 transition-colors"
        >
          Sign in
        </Link>

        <Link
          href="/login"
          className="px-5 py-2.5 bg-black text-white text-sm md:text-base font-medium rounded-lg hover:bg-red-600 transition-colors duration-200"
        >
          Try now
        </Link>
      </div>
    </nav>
  );
}
