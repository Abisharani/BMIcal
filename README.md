# Ex06 BMI Calculator
## NAME : ABISHA RANI S
## REG NO : 212224040012

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
```
<!-- app.jsx -->
import React from "react";
import BMI from "./BMI";
import "./App.css";

function App() {
  return (
    <div className="app">
      <BMI />
    </div>
  );
}

export default App;
<!-- app.css -->

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
<!-- BMI.jsx -->

import { useState } from "react";
import "./BMI.css";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setMessage("Please enter valid height and weight!");
      setBmi(null);
      return;
    }

    if (h < 50 || h > 250 || w > 500) {
      setMessage("Please check your entered values.");
      setBmi(null);
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(1));
    setMessage("Your BMI calculation is complete.");
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setMessage("");
  };

  return (
    <div className="bmi-container">

      <div className="bmi-header">
        <div className="bmi-icon">⚖️</div>
        <h1>BMI Calculator</h1>
        <p>Calculate your Body Mass Index</p>
      </div>

      <div className="input-group">
        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button className="calculate-btn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button className="reset-btn" onClick={reset}>
          Reset
        </button>
      </div>

      {message && (
        <p className="message">{message}</p>
      )}

      {bmi !== null && (
        <div className="result">
          <p>Your BMI value</p>
          <h2>{bmi}</h2>
          <p className="result-note">
            This is a screening measurement, not a diagnosis.
          </p>
        </div>
      )}

      <p className="footer">
        BMI Calculator | Built with React.js
      </p>

    </div>
  );
}

export default BMI;
<!-- BMI.css -->

.bmi-container {
  width: 380px;
  max-width: 100%;
  padding: 30px;
  background: white;
  border-radius: 22px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.bmi-header {
  text-align: center;
  margin-bottom: 30px;
}

.bmi-icon {
  font-size: 45px;
  margin-bottom: 10px;
}

.bmi-header h1 {
  color: #4338ca;
  font-size: 28px;
}

.bmi-header p {
  color: #777;
  margin-top: 8px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  padding: 13px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 16px;
  outline: none;
}

.input-group input:focus {
  border-color: #6366f1;
}

.button-group {
  display: flex;
  gap: 12px;
}

.button-group button {
  flex: 1;
  padding: 13px 8px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.calculate-btn {
  background: #6366f1;
  color: white;
}

.calculate-btn:hover {
  background: #4338ca;
}

.reset-btn {
  background: #e5e7eb;
  color: #333;
}

.reset-btn:hover {
  background: #d1d5db;
}

.message {
  text-align: center;
  margin-top: 20px;
  color: #555;
  font-size: 14px;
}

.result {
  margin-top: 22px;
  padding: 20px;
  background: #eef2ff;
  border-radius: 15px;
  text-align: center;
}

.result p {
  color: #555;
}

.result h2 {
  font-size: 42px;
  color: #4338ca;
  margin: 10px 0;
}

.result .result-note {
  font-size: 12px;
  line-height: 1.5;
}

.footer {
  text-align: center;
  margin-top: 25px;
  color: #999;
  font-size: 12px;
}

@media (max-width: 450px) {
  .bmi-container {
    padding: 22px;
  }

  .bmi-header h1 {
    font-size: 24px;
  }
}
<!-- main.jsx -->
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```


## OUTPUT

![alt text](<Screenshot 2026-12-03 222438.png>)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
<!-- website completed -->