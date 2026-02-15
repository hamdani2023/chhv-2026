"use client";

import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "submission", label: "Submission" },
    { id: "topics", label: "Topics" },
    { id: "speakers", label: "Speakers" },
    { id: "program", label: "Program" },
    { id: "honorary", label: "Honorary" },
    { id: "chair", label: "Chairs" },
    { id: "scientific", label: "Scientific" },
    { id: "organizational", label: "Organizational" },
    { id: "important-dates", label: "Dates" },
    { id: "contact", label: "Contact" },
  ];

  // Scroll detection for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Progress bar
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      setScrollProgress(scrolled);

      // Active section detection
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offset = 80;
      const sectionPosition = section.offsetTop - offset;
      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMobileMenuOpen && !target.closest(".nav-container")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Section Navigation Indicator */}
      <div className="section-nav">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={`section-nav-item ${
              activeSection === section.id ? "active" : ""
            }`}
            onClick={() => scrollToSection(section.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                scrollToSection(section.id);
              }
            }}
            aria-label={`Navigate to ${section.label}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="section-nav-dot" />
            <div className="section-nav-tooltip">{section.label}</div>
          </div>
        ))}
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
        {/* Progress bar */}
        <div
          className="nav-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div className="nav-container">
          {/* Logo/Brand */}
          <button
            className="nav-brand"
            onClick={() => scrollToSection("home")}
            aria-label="Go to home"
          >
            <svg className="brand-icon" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="brand-text">
              <span className="brand-title">GCGH</span>
              <span className="brand-year">2026</span>
            </div>
          </button>

          {/* Desktop Menu */}
          <ul className={`nav-menu ${isMobileMenuOpen ? "mobile-active" : ""}`}>
            <li>
              <button
                className={`nav-link ${
                  activeSection === "home" ? "active" : ""
                }`}
                onClick={() => scrollToSection("home")}
              >
                Home
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "about" ? "active" : ""
                }`}
                onClick={() => scrollToSection("about")}
              >
                About
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${
                  activeSection === "topics" ? "active" : ""
                }`}
                onClick={() => scrollToSection("topics")}
              >
                Topics
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${
                  activeSection === "submission" ? "active" : ""
                }`}
                onClick={() => scrollToSection("submission")}
              >
                Submission
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "speakers" ? "active" : ""
                }`}
                onClick={() => scrollToSection("speakers")}
              >
                Speakers
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "program" ? "active" : ""
                }`}
                onClick={() => scrollToSection("program")}
              >
                Program
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "honorary" ? "active" : ""
                }`}
                onClick={() => scrollToSection("honorary")}
              >
                Honorary
              </button>
            </li>

            {/* Committees Dropdown */}
            <li className="nav-item-dropdown">
              <button className="nav-link dropdown-trigger">
                Committees
                <svg
                  className="dropdown-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <ul className="dropdown-menu">
                <li className="dropdown-item">
                  <button
                    className="dropdown-link"
                    onClick={() => scrollToSection("chair")}
                  >
                    <svg
                      className="dropdown-icon-item"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    Chair Committees
                  </button>
                </li>
                <li className="dropdown-item">
                  <button
                    className="dropdown-link"
                    onClick={() => scrollToSection("scientific")}
                  >
                    <svg
                      className="dropdown-icon-item"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                    Scientific Committee
                  </button>
                </li>
                <li className="dropdown-item">
                  <button
                    className="dropdown-link"
                    onClick={() => scrollToSection("organizational")}
                  >
                    <svg
                      className="dropdown-icon-item"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="14" y="14" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                    </svg>
                    Organizational Committee
                  </button>
                </li>
              </ul>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "important-dates" ? "active" : ""
                }`}
                onClick={() => scrollToSection("important-dates")}
              >
                Important Dates
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${
                  activeSection === "contact" ? "active" : ""
                }`}
                onClick={() => scrollToSection("contact")}
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className={`mobile-menu-toggle ${isMobileMenuOpen ? "active" : ""}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="hamburger"></span>
            <span className="hamburger"></span>
            <span className="hamburger"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
