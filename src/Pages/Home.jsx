import Navbar from "../components/navbar/Navbar";
import Content from "../components/content/Content";
import FeaturedCase from "../components/projects/FeaturedCase";
import Documentation from "../components/documentation/Documentation";
import Projects from "../components/projects/Project";
import About from "../components/about/About";
import Service from "../components/services/Service";
import Skill from "../components/skills/Skill";
import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";

const Home = () => {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main id="main">
        <Content />
        <FeaturedCase />
        <Documentation />
        <Projects />
        <About />
        <Service />
        <Skill />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
