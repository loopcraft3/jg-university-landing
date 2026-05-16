import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Campus from "@/components/Campus";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-navy-950">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Campus />
      <Partners />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
