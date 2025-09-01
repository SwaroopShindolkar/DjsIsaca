import React from "react";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const goToEvents = () => {
    navigate("/events"); // goes to /events route
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to DjsIsaca</h1>
        <p className="hero-subtitle">
          Empowering Students with Innovation, Technology & Cybersecurity
        </p>
        <button className="hero-btn" onClick={goToEvents}>
          Explore Events
        </button>
      </div>
    </section>
  );
};

export default Hero;
