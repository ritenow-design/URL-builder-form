import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CognosUrlBuilder from "./components/CognosUrlBuilder";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CognosUrlBuilder />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

