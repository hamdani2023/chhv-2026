"use client";

import React from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Topics from "./components/Topics";

import Submission from "./components/Submission";

import Chaircommittee from "./components/Chaircommittee";

import Scientificcommittee from "./components/Scientificcommittee";
import Organizingcommittee from "./components/Organizingcommittee";
import HonoraryPresidency from "./components/HonoraryPresidency";
import Importantdates from "./components/Importantdates";

import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <Navbar />

      {/* Home Section */}
      <section id="home">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" >
        <About />
      </section>


      {/* Tracks Section */}
      <section id="topics" >
           
           <Topics />
      </section>

      {/* Submission Section */}
      <section
        id="submission" 
      >
        <div className="container">
          <Submission />
        </div>
      </section>


      {/* Speakers Section 
      <section
        id="speakers"
        style={{ minHeight: "100vh", padding: "4rem 2rem" }}
      >
        <div className="container">
          <h2>Keynote Speakers</h2>
          <div>Speakers Component - Add your content here</div>
        </div>
      </section>
     */}
     
      {/* Program Section 
      <section
        id="program"
        style={{ minHeight: "100vh", padding: "4rem 2rem" }}
      >
        <div className="container">
          <h2>Conference Program</h2>
          <div>Program Component - Add your content here</div>
        </div>
      </section>
      */}

      {/* Honorary Presidency Section */}
      <section
        id="honorary" 
      >
        <HonoraryPresidency />
      </section>

      {/* Chair Committees Section */}
      <section id="chair">
        <Chaircommittee />
      </section>

      {/* Scientific Committee Section */}
      <section
        id="scientific" 
      >
        <Scientificcommittee />
      </section>

      {/* Organizational Committee Section */}
      <section
        id="organizational" 
      >
        <Organizingcommittee />
      </section>

      {/* Important Dates Section */}
      <section
        id="important-dates" 
      >
        
        
          <Importantdates />
        
      </section>

      {/* Contact Section */}
      <section
        id="contact" 
      >
        <Contact />
      </section>

      <Footer />
    </div>
  );
}
