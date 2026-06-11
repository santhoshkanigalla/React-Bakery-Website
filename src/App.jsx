import { useState } from "react";

import TopPreviewBar from "./components/TopPreviewBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

import FeaturedBreads from "./components/FeaturedBreads";
import Products from "./components/Products";

import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [viewWidth, setViewWidth] = useState("100%");

  return (
    <>
      {/* Device Preview Bar */}
      <TopPreviewBar setViewWidth={setViewWidth} />

      {/* Website Container */}
      <div
        style={{
          width: viewWidth,
          margin: "0 auto",
          transition: "all 0.4s ease",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Featured Breads */}
        <FeaturedBreads />

        {/* Products */}
        <Products />

        {/* About */}
        <About />

        {/* Testimonials */}
        <Testimonials />

        {/* Gallery */}
        <Gallery />

        {/* Contact */}
        <Contact />

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;