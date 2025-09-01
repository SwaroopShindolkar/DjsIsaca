import Header from "./Header";
import { Routes, Route } from "react-router-dom";
import Hero from "./Hero";
import Home from "../Pages/Home";
import Footer from "./Footer";
import "./App.css";
import Events from "../Pages/Events";
import AboutUs from "../Pages/AboutUs";
import Contact from "../Pages/Contact";
import Team from "../Pages/Team";

function App() {
  return (
    <>
      <Header />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
