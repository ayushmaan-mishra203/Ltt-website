import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExploreSection from "./components/ExploreSection";
import VideosSection from "./components/VideosSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ExploreSection />
      <VideosSection />
      <AboutSection />
      <Footer />
    </>
  );
}
