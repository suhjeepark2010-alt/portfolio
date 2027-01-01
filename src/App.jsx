import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Cover from "./components/Cover";
import AboutMe from "./components/AboutMe";
import Academics from "./components/Academics";
import Varsity from "./components/Varsity";
import Activities from "./components/Activities";
import Projects from "./components/Projects";
import Volunteers from "./components/Volunteers";
import Research from "./components/Research";
import Certification from "./components/Certification";
import Honors from "./components/Honors";
import Contact from "./components/Contact";
import { profile } from "./data/content";

function App() {
  const [theme, setTheme] = useState("split");
  const [group, setGroup] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[data-theme]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTheme(entry.target.dataset.theme);
            setGroup(entry.target.dataset.group);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav name={profile.name} theme={theme} activeGroup={group} />
      <main>
        <Cover />
        <AboutMe />
        <Academics />
        <Varsity />
        <Activities />
        <Projects />
        <Volunteers />
        <Research />
        <Certification />
        <Honors />
        <Contact />
      </main>
    </>
  );
}

export default App;
