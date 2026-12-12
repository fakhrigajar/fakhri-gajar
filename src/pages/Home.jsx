import { useLayoutEffect, useState } from "react";
import { useLocation, useNavigationType } from "react-router";
import Hero from "../components/Hero/Hero";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Education from "../components/Education/Education";
import Journey from "../components/Journey/Journey";
import Certificates from "../components/Certificates/Certificates";
import Achievements from "../components/Achievements/Achievements";
import Contact from "../components/Contact/Contact";
import { scrollInstantly } from "../lib/scroll";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import { useLanguage } from "../context/language";

// Where the visitor was on the home page, so the browser's back button returns there.
let savedScrollY = null;

function Home() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { t } = useLanguage();

  useDocumentMeta({
    title: t("meta.title"),
    description: t("meta.description"),
    path: "/",
  });

  // Only the location the page opened with matters; later in-page anchor clicks scroll natively.
  const [arrival] = useState(() => ({
    hash: location.hash,
    isBack: navigationType === "POP",
  }));

  useLayoutEffect(() => {
    const target =
      arrival.hash && document.getElementById(arrival.hash.slice(1));

    if (arrival.isBack && savedScrollY !== null) {
      scrollInstantly(() => window.scrollTo(0, savedScrollY));
    } else if (target) {
      scrollInstantly(() => target.scrollIntoView());
    }

    const saveScroll = () => {
      savedScrollY = window.scrollY;
    };
    window.addEventListener("scroll", saveScroll, { passive: true });
    return () => window.removeEventListener("scroll", saveScroll);
  }, [arrival]);

  return (
    <main>
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Journey />
      <Certificates />
      <Achievements />
      <Contact />
    </main>
  );
}

export default Home;
