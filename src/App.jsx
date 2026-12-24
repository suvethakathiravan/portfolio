import { useEffect, useState } from "react";
import About from "./components/About";
import { Header, Loader, Tube } from "./components/Chrome";
import Contact from "./components/Contact";
import Credits from "./components/Credits";
import Guide from "./components/Guide";
import Stage from "./components/Stage";
import { startSmoothScroll } from "./lib/scroll";

export default function App() {
  const [programme, setProgramme] = useState(null);
  useEffect(() => startSmoothScroll(), []);

  return (
    <>
      <Header />
      <main>
        <Stage onOpen={setProgramme} />
        <About />
        <Credits />
      </main>
      <Contact />
      <Guide index={programme} onChange={setProgramme} />
      <svg className="defs" aria-hidden="true">
        <clipPath id="crt" clipPathUnits="objectBoundingBox">
          <path d="M.08 .035Q.5 -.012 .92 .035 .965 .04 .972 .09 1.012 .5 .972 .91 .965 .96 .92 .965 .5 1.012 .08 .965 .035 .96 .028 .91 -.012 .5 .028 .09 .035 .04 .08 .035Z" />
        </clipPath>
      </svg>
      <Tube />
      <Loader />
    </>
  );
}
