import React, { useState } from "react";
import axios from "axios";
import "./Add.css";

function Add() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const calculate = async () => {
    setResult(null);
    setErrorMessage(null);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/add",
        {},
        {
          params: {
            num1: num1,
            num2: num2,
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      setErrorMessage("An error occurred while calling the API.");
    }
  };

  return (
    <div className="container">
      <h2>Add Two Numbers</h2>

      <div className="input-group">
        <label>Number 1</label>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter number 1"
        />
      </div>

      <div className="input-group">
        <label>Number 2</label>
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter number 2"
        />
      </div>

      <button onClick={calculate} className="btn">Add</button>

      {result !== null && (
        <div className="result">
          Result: <span>{result}</span>
        </div>
      )}

      {errorMessage && <div className="error">{errorMessage}</div>}
    </div>
  );
}

export default Add;
