# Ex06 BMI Calculator
## Date: 8/12/2026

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
App.jsx
```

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
```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f4f8f6;
}

header {
  height: 75px;
  background: #123c35;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8%;
}

header h2 {
  letter-spacing: 2px;
}

header span {
  color: #6ee7b7;
}

nav {
  display: flex;
  gap: 30px;
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  color: #6ee7b7;
}

.hero {
  min-height: 350px;
  background: linear-gradient(120deg, #164e41, #55a88a);
  display: flex;
  align-items: center;
  padding: 50px 10%;
  color: white;
}

.hero-content h1 {
  font-size: 42px;
  line-height: 1.3;
  margin-bottom: 15px;
}

.hero-content p {
  font-size: 17px;
  margin-bottom: 25px;
}

.hero-btn {
  display: inline-block;
  background: white;
  color: #164e41;
  padding: 13px 25px;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
}

.calculator {
  text-align: center;
  padding: 55px 20px;
}

.calculator h1 {
  color: #164e41;
  margin-bottom: 12px;
}

.subtitle {
  color: #777;
  margin-bottom: 25px;
}

.card {
  background: white;
  max-width: 430px;
  margin: auto;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  text-align: left;
}

.card label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #164e41;
}

.card input {
  width: 100%;
  padding: 13px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 15px;
}

.buttons {
  display: flex;
  gap: 12px;
}

.buttons button {
  flex: 1;
  padding: 13px;
  border: none;
  border-radius: 5px;
  background: #168568;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.buttons button:hover {
  background: #105c49;
}

.buttons .reset {
  background: #555;
}

.result {
  text-align: center;
  background: #e5f5ed;
  margin-top: 25px;
  padding: 20px;
  border-radius: 8px;
  color: #164e41;
}

.result h1 {
  font-size: 40px;
  margin: 12px 0;
}

.error {
  color: red;
  margin-top: 15px;
  text-align: center;
}

.about {
  text-align: center;
  padding: 45px 20px;
  background: #e8f3ee;
}

.about h2 {
  color: #164e41;
  margin-bottom: 15px;
}

.about p {
  margin: 10px;
}

.categories {
  margin: 20px 0;
  color: #236b56;
  font-weight: bold;
}

.about small {
  color: #666;
}

footer {
  background: #123c35;
  color: white;
  text-align: center;
  padding: 22px;
  line-height: 1.8;
  font-size: 14px;
}

@media (max-width: 600px) {
  header {
    height: auto;
    padding: 20px;
    flex-direction: column;
    gap: 15px;
  }

  nav {
    gap: 15px;
  }

  .hero-content h1 {
    font-size: 30px;
  }

  .card {
    padding: 20px;
  }
}
```
index.css
```

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
}
```


## OUTPUT

![bmi calculator](src/image1.png)

![bmi calculator](src/image2.png)



## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category..