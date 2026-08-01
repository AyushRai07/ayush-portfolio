import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Tech from "./components/Tech";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToHome from "./components/BackToHome";

export default function App() {
  return (
    <div className="relative">
      <div className="fixed inset-0 bg-grid pointer-events-none z-0" />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Services />
      <Tech />
      <Projects />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToHome />
    </div>
  );
}
