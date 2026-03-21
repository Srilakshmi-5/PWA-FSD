import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Initialize theme from localStorage or default to dark
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    // Apply theme to the root element for CSS variables to work
    document.documentElement.setAttribute("data-theme", isDarkMode ? "dark" : "light");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <div className="header-top">
          <h1>🚀 Smart Study Hub</h1>
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
        <p>Boost your productivity with style ✨</p>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard">
        <div className="card">
          <h2>📋 Tasks</h2>
          <ul>
            <li>✔ Complete Assignment</li>
            <li>📘 Study React</li>
            <li>🏃 Workout</li>
          </ul>
        </div>

        <div className="card">
          <h2>⏱️ Pomodoro</h2>
          <h1 className="timer-text">25:00</h1>
          <button className="action-btn">Start</button>
        </div>

        <div className="card">
          <h2>📊 Productivity</h2>
          <p className="stat">75% Completed</p>
        </div>

        <div className="card">
          <h2>😊 Mood</h2>
          <div className="mood">
            <span>😃</span>
            <span>😐</span>
            <span>😴</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;