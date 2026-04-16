import React, { useState } from "react";
// import "./style.css";
import "./components/style.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      
      {/* Background Glow */}
      <div className="bg-blobs">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="toggle-container" onClick={() => setDark(!dark)}>
        <span>Dark Mode</span>
        <div className={`toggle-switch ${dark ? "active" : ""}`}>
          <div className="toggle-circle"></div>
        </div>
      </div>

      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;