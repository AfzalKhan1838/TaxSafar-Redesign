import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    // <section className="hero">
    <section className="hero" data-aos="fade-up">
      <section id="home" className="hero">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Smart Tax Solutions for Modern India</h1>
        <p>
          File taxes, manage GST, and grow your business with expert support.
        </p>
        <button className="btn-primary">Get Started</button>
      </motion.div>
    </section>
    </section>
  );
}

export default Hero;