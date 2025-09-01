import React from "react";
import "./Events.css";
import FlagShip from "../assets/FlagShip.png";
import Hackcellence from "../assets/Hackcellence.png";
import Syn3rgy from "../assets/Syn3rgy.png";
import BreachBytes from "../assets/BreachBytes.png";
import IsacaIntiation from "../assets/IsacaIntiation.png";


const Events = () => {
  return (
    <div className="events">
      <h1 className="events-title">Our Events</h1>

      {/* Event 1 */}
      <div className="event-row normal">
        <div className="event-text">
          <h2>FlagShip Event</h2>
          <p>
            Flagship event is the premier or most important conference,
            competition, or program that showcases an organization’s expertise,
            innovation, and community impact.
          </p>
        </div>
        <div className="event-img">
          <img src={FlagShip} alt="FlagShip Event" />
        </div>
      </div>

      {/* Event 2 */}
      <div className="event-row reverse">
        <div className="event-text">
          <h2>Hackcellence</h2>
          <p>
            A premier hackathon event that brings together developers and
            innovators to create solutions for real-world problems.
          </p>
        </div>
        <div className="event-img">
          <img src={Hackcellence} alt="Hackcellence" />
        </div>
      </div>

      {/* Event 3 */}
      <div className="event-row normal">
        <div className="event-text">
          <h2>Syn3rgy</h2>
          <p>
            Syn3rgy celebrates collaboration and teamwork through creative
            competitions and brainstorming challenges.
          </p>
        </div>
        <div className="event-img">
          <img src={Syn3rgy} alt="Syn3rgy" />
        </div>
      </div>

      {/* Event 4 */}
      <div className="event-row reverse">
        <div className="event-text">
          <h2>Breach Bytes</h2>
          <p>
            A cybersecurity-focused event highlighting latest trends, threats,
            and hands-on sessions.
          </p>
        </div>
        <div className="event-img">
          <img src={BreachBytes} alt="Breach Bytes" />
        </div>
      </div>

      {/* Event 5 */}
      <div className="event-row normal">
        <div className="event-text">
          <h2>Isaca Initiation</h2>
          <p>
            A formal introduction to ISACA, welcoming new members and showcasing
            opportunities for growth and networking.
          </p>
        </div>
        <div className="event-img">
          <img src={IsacaIntiation} alt="Isaca Initiation" />
        </div>
      </div>
    </div>
  );
};

export default Events;
