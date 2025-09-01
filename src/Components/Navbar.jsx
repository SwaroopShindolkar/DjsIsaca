import React from "react";
import { Link } from "react-router-dom"; // if you’re using React Router
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <ul className="flex space-x-6">
          <li>
            <Link
              to="/"
              className="hover:text-yellow-400 transition-colors duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-yellow-400 transition-colors duration-200"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-yellow-400 transition-colors duration-200"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/team"
              className="hover:text-yellow-400 transition-colors duration-200"
            >
              Team
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
