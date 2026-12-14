import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTASection from "@/components/landing/CTA";
import Testimonial from "@/components/landing/Testimonials";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <Navbar />
        <Hero />
        <Features />
        <CTASection />
        <Testimonial />
        <Footer />
      </main>
    </div>
  );
}
