"use client";

import React, { useState, useEffect } from "react";

interface Particle {
  left: number;
  top: number;
  delay: number;
}

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  /* --------------------------
     Ensure client-only rendering
  ---------------------------*/
  useEffect(() => {
    setMounted(true);
  }, []);

  /* --------------------------
     Generate particles AFTER mount
  ---------------------------*/
  useEffect(() => {
    const generatedParticles: Particle[] = Array.from({ length: 12 }).map(
      (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: i * 1.5,
      }),
    );

    setParticles(generatedParticles);
  }, []);

  /* --------------------------
     Parallax scroll effect
  ---------------------------*/
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* --------------------------
     Countdown timer
  ---------------------------*/
  useEffect(() => {
    const deadline = new Date("2026-06-07T23:59:59").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = deadline - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  /* --------------------------
     Prevent hydration mismatch
  ---------------------------*/
  if (!mounted) return null;

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>

        {/* Gradient Orbs */}
        <div className="hero-gradient-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>

        {/* Particles (Hydration Safe) */}
        <div className="hero-particles">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="particle"
              style={{
                animationDelay: `${particle.delay}s`,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
            />
          ))}
        </div>

        <div className="hero-grid"></div>
      </div>

      <div
        className="hero-container"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div className="hero-content">
          {/* Badge */}
          <div className="hero-badge">
            <span className="badge-icon">🌱</span>
            <span>
              1st National Seminar • June 07, 2026 • Tissemsilt, Algeria
            </span>
          </div>

          {/* Title */}
          <h1 className="hero-title">
            Pioneering the Future of{" "}
            <span className="hero-title-highlight">Green Chemistry</span> &{" "}
            <span className="hero-title-highlight-alt">Sustainable Energy</span>
          </h1>

          {/* Stats */}
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Research Tracks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free Access</div>
            </div>

            {/* Countdown */}
            <div className="hero-countdown">
              <div className="countdown-timer">
                <div className="countdown-item">
                  <div className="countdown-value">{timeLeft.days}</div>
                  <div className="countdown-unit">Days</div>
                </div>

                <div className="countdown-separator">:</div>

                <div className="countdown-item">
                  <div className="countdown-value">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </div>
                  <div className="countdown-unit">Hours</div>
                </div>

                <div className="countdown-separator">:</div>

                <div className="countdown-item">
                  <div className="countdown-value">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </div>
                  <div className="countdown-unit">Minutes</div>
                </div>

                <div className="countdown-separator">:</div>

                <div className="countdown-item">
                  <div className="countdown-value">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </div>
                  <div className="countdown-unit">Seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
