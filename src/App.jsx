import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import GitHubProjects from "./components/GitHubProjects";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <div className="min-h-screen">
      <Preloader />
      <BackgroundBlobs />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <Marquee />
        <Projects />
        <GitHubProjects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
