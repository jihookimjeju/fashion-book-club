import Activities from "@/components/Activities";
import ActivityLog from "@/components/ActivityLog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NoteSection from "@/components/NoteSection";
import NoticeBar from "@/components/NoticeBar";
import TryIt from "@/components/TryIt";
import Wardrobe from "@/components/Wardrobe";

export default function Home() {
  return (
    <>
      <NoticeBar />
      <Header />
      <main>
        <Hero />
        <Activities />
        <TryIt />
        <Gallery />
        <NoteSection />
        <Wardrobe />
        <ActivityLog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
