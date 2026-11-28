import { useState, useEffect } from "react";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Contact from "./components/sections/Contact";
import FAQ from "./components/sections/FAQ";

import Hero from "./components/sections/Hero";
import Pricing from "./components/sections/Pricing";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Trusted from "./components/ui/Trusted";
import Popup from "./components/layout/Popup";

const App = () => {
  const [modelOpen, setModelOpen] = useState(false);
  const [modelType, setModelType] = useState("");
  
  function openPopup(type) {
    setModelType(type);
    setModelOpen(true);
  }

  function closePopup() {
    setModelOpen(false);
  }

  useEffect(() => {
    if (modelOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modelOpen]);

  return (
    <div>
      <Navbar onOpenPopup={openPopup} />
      {modelOpen && <Popup mode={modelType} onClose={closePopup} onModeChange={setModelType} />}
      <Hero />
      <Services />
      <Projects />
      <Trusted />
      <Pricing />
      <FAQ />
      <hr className="text-neutral-400" />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
