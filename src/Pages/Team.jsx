import React from "react";
import "./Team.css";

// Leadership
import CP from "../assets/Chairperson.png";
import VCP from "../assets/ViceChairperson.png";
import Sec from "../assets/Secretary.png";
import Tres from "../assets/Treasurer.png";

// Creatives
import C1 from "../assets/Creatives1.png";
import C2 from "../assets/Creatives2.png";

// Tech
import T1 from "../assets/TechHead1.png";
import T2 from "../assets/TechHead2.png";

// Editorial
import E1 from "../assets/Editorial1.png";
import E2 from "../assets/Editorial2.png";

// Logistics
import L1 from "../assets/Logistics1.png";
import L2 from "../assets/Logistics2.png";

// Events
import Ev from "../assets/Events.png";

// Marketing
import M1 from "../assets/Marketing1.png";
import M2 from "../assets/Marketing2.png";

// Publicity
import P from "../assets/Publicity.png";

const Team = () => {
  return (
    <div className="team">
      <h1 className="team-title">Meet Our Team</h1>

      {/* Leadership */}
      <div className="team-group">
        <h2>Leadership</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={CP} alt="Chairperson" />
            <h3>Chairperson</h3>
            <p>Rushab Shah</p>
          </div>
          <div className="team-card">
            <img src={VCP} alt="Vice Chairperson" />
            <h3>Vice-Chairperson</h3>
            <p>Om Viroje</p>
          </div>
          <div className="team-card">
            <img src={Sec} alt="Secretary" />
            <h3>Secretary</h3>
            <p>Mrunal Shah</p>
          </div>
          <div className="team-card">
            <img src={Tres} alt="Treasurer" />
            <h3>Treasurer</h3>
            <p>Archit Jain</p>
          </div>
        </div>
      </div>

      {/* Creatives */}
      <div className="team-group">
        <h2>Creatives</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={C1} alt="Creatives Head 1" />
            <h3>Creatives Head</h3>
            <p>Sanika Billaya</p>
          </div>
          <div className="team-card">
            <img src={C2} alt="Creatives Head 2" />
            <h3>Creatives Head</h3>
            <p>Rujuta Mumbarkar</p>
          </div>
        </div>
      </div>

      {/* Technical */}
      <div className="team-group">
        <h2>Technical</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={T1} alt="Tech Head 1" />
            <h3>Technical Head</h3>
            <p>Vansh Mandot</p>
          </div>
          <div className="team-card">
            <img src={T2} alt="Tech Head 2" />
            <h3>Technical Head</h3>
            <p>Tushar Naik</p>
          </div>
        </div>
      </div>

      {/* Editorial */}
      <div className="team-group">
        <h2>Editorial</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={E1} alt="Editorial Head 1" />
            <h3>Editorial Head</h3>
            <p>Araminta Kolekar</p>
          </div>
          <div className="team-card">
            <img src={E2} alt="Editorial Head 2" />
            <h3>Editorial Head 2</h3>
            <p>Ssruvi Rupani</p>
          </div>
        </div>
      </div>

      {/* Logistics */}
      <div className="team-group">
        <h2>Logistics</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={L1} alt="Logistics Head 1" />
            <h3>Logistics Head</h3>
            <p>Bhavik Thakkar</p>
          </div>
          <div className="team-card">
            <img src={L2} alt="Logistics Head 2" />
            <h3>Logistics Head 2</h3>
            <p>Shreya Swaminathan</p>
          </div>
        </div>
      </div>

      {/* Events */}
      <div className="team-group">
        <h2>Events</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={Ev} alt="Events Head" />
            <h3>Events Head</h3>
            <p>Shantanu Bhor</p>
          </div>
        </div>
      </div>

      {/* Marketing */}
      <div className="team-group">
        <h2>Marketing</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={M1} alt="Marketing Head 1" />
            <h3>Marketing Head</h3>
            <p>Riva Tikko</p>
          </div>
          <div className="team-card">
            <img src={M2} alt="Marketing Head 2" />
            <h3>Marketing Head</h3>
            <p>Neel Mehta</p>
          </div>
        </div>
      </div>

      {/* Publicity */}
      <div className="team-group">
        <h2>Publicity</h2>
        <div className="team-row">
          <div className="team-card">
            <img src={P} alt="Publicity Head" />
            <h3>Publicity Head</h3>
            <p>Kevin Savla</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
