import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import UIUXProjects from "./components/UIUXProjects";
import Achievements from "./components/Achievements";
import Volunteering from "./components/Volunteering";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <UIUXProjects />
      <Achievements />
      <Volunteering />
      <Contact />
      <Footer />
    </>
  );
}