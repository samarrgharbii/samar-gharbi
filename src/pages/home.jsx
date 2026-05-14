import About from "../components/about";
import Contact from "../components/contact";
import Education from "../components/education";
import Experience from "../components/experience";
import Footer from "../components/footer";
import Header from "../components/header";
import Languages from "../components/langue";
import Projets from "../components/projets";
import Skills from "../components/skills";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <About />
        <Projets />
        <Skills />
        <Experience />
        <Education />
        <Languages /> 
        <Contact />
      </main>
      <Footer />
    </>
  );
}