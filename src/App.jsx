import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home";
import PrivacyAndPolicy from "./Components/PrivacyAndPolicy";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/privacy-policy" element={<PrivacyAndPolicy/>} />
      </Routes>
    </Router>
  );
}

export default App;
