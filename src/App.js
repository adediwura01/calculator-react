import './App.css';
import React, { useState } from 'react';

function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handleDigitClick = (digit) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      if (digit === '.' && displayValue.includes('.')) return; 
      setDisplayValue(displayValue === '0' && digit !== '.' ? digit : displayValue + digit);
    }
  };

  const handleOperatorClick = (op) => {
    if (firstOperand == null) {
      setFirstOperand(parseFloat(displayValue));
    } else if (operator) {
      const result = performCalculation(firstOperand, parseFloat(displayValue), operator);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }
    setOperator(op);
    setWaitingForSecondOperand(true);
  };

  const handleEqualsClick = () => {
    if (operator && firstOperand != null) {
      const result = performCalculation(firstOperand, parseFloat(displayValue), operator);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    }
  };

  const handleClearClick = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performCalculation = (first, second, op) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '×': return first * second;
      case '÷': return second !== 0 ? first / second : 'Error';
      case '%': return first % second;
      case '^': return Math.pow(first, second);
      default: return second;
    }
  };

  return (
    <div className="calculator">
      <div className="display">{displayValue}</div>
      <div className="buttons">
        
        <button onClick={() => handleDigitClick("1")}>1</button>
        <button onClick={() => handleDigitClick("2")}>2</button>
        <button onClick={() => handleDigitClick("3")}>3</button>
        <button className="operator" onClick={() => handleOperatorClick("×")}>×</button>
        <button className="operator" onClick={() => handleOperatorClick("÷")}>÷</button>

        <button onClick={() => handleDigitClick("4")}>4</button>
        <button onClick={() => handleDigitClick("5")}>5</button>
        <button onClick={() => handleDigitClick("6")}>6</button>
        <button className="operator" onClick={() => handleOperatorClick("+")}>+</button>
        <button className="operator" onClick={() => handleOperatorClick("-")}>-</button>

        <button onClick={() => handleDigitClick("7")}>7</button>
        <button onClick={() => handleDigitClick("8")}>8</button>
        <button onClick={() => handleDigitClick("9")}>9</button>
        <button className="operator" onClick={() => handleOperatorClick("%")}>%</button>
        <button className="operator" onClick={() => handleOperatorClick("^")}>^</button>

        <button onClick={() => handleDigitClick(".")}>.</button>
        <button onClick={() => handleDigitClick("0")}>0</button>
        <button onClick={handleClearClick}> <img src='/close.png' alt='C' className='icon' /> </button>
        <button className="equals" onClick={handleEqualsClick}>=</button>
      </div>
    </div>
  );
}

export default App;
