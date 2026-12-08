
import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = () => {
    const w = Number(weight);
    const h = Number(height);

    if (w <= 0 || h <= 0 || !weight || !height) {
      setError("Please enter valid height and weight!");
      setBmi(null);
      setCategory("");
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
    setError("");
  };

  return (
    <div className="website">
      <header>
        <h2>HEALTH<span>CARE</span></h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#calculator">BMI Calculator</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Know Your Body.<br />Improve Your Health.</h1>
          <p>
            Calculate your Body Mass Index and understand
            your healthy weight range.
          </p>
          <a href="#calculator" className="hero-btn">
            Calculate BMI
          </a>
        </div>
      </section>

      <section className="calculator" id="calculator">
        <h1>BMI CALCULATOR</h1>
        <p className="subtitle">
          Enter your details to calculate your Body Mass Index
        </p>

        <div className="card">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="0"
          />

          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            min="0"
          />

          <div className="buttons">
            <button onClick={calculateBMI}>Calculate BMI</button>
            <button className="reset" onClick={reset}>Reset</button>
          </div>

          {error && <p className="error">{error}</p>}

          {bmi !== null && (
            <div className="result">
              <h2>Your BMI Result</h2>
              <h1>{bmi}</h1>
              <p>Category: <strong>{category}</strong></p>
            </div>
          )}
        </div>
      </section>

      <section className="about" id="about">
        <h2>Understanding BMI</h2>
        <p>
          BMI is calculated by dividing a person's weight
          in kilograms by the square of their height in meters.
        </p>
        <div className="categories">
          <p>Below 18.5 – Underweight</p>
          <p>18.5 to 24.9 – Normal Weight</p>
          <p>25 to 29.9 – Overweight</p>
          <p>30 and above – Obese</p>
        </div>
        <small>
          BMI is a screening measure, not a diagnosis of health.
        </small>
      </section>

      <footer>
        <p>Designed by: Dharani Sree P.</p>
        <p>Register Number: 212224040071</p>
        <p>© 2026 HEALTHCARE | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;