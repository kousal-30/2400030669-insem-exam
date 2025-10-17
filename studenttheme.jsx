import React, { useState, useEffect } from "react";
import "./App.css"; 

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.className = theme; 
    localStorage.setItem("theme", theme); 
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="app">
      <h1>Student Theme Preference</h1>
      <p>Current Theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default App;
body.light {
  background-color: #f8f9fa;
  color: #212529;
  transition: all 0.3s ease;
}

body.dark {
  background-color: #212529;
  color: #f8f9fa;
  transition: all 0.3s ease;
}

.app {
  text-align: center;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

button {
  margin-top: 1rem;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #007bff;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #0056b3;
}


















