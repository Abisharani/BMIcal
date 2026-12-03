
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
