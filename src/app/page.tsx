import Hero from "@/components/Hero";
import Invitation from "@/components/Invitation";
import Countdown from "@/components/Countdown";
import Venue from "@/components/Venue";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-page">
      <MusicPlayer />
      <Hero />
      <Invitation />
      <Countdown />
      <Venue />
      <Gallery />
      <Footer />
    </main>
  );
}
