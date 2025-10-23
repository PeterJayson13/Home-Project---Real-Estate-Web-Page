import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from './components/About';
import Featured from "./components/Featured";  
import BrandLogoStrip from "./components/BrandLogoStrip.jsx"; 
import SearchListing from "./components/SearchListing.jsx";
import ImageGallery from "./components/ImageGallery.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx"; 

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Featured />  
      <SearchListing />
      <BrandLogoStrip />
      <ImageGallery />
      <Services />
      <Contact />
      <Footer />  
    </div>
  );
}

export default App;
