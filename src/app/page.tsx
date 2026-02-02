import {
  StarField,
  Hero,
  About,
  TrackRecord,
  Philosophy,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <StarField />
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-16 md:py-24">
        <Hero />
        <About />
        <TrackRecord />
        <Philosophy />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
