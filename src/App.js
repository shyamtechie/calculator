import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');

  const append = (value) => {
    if (display === '0') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const clear = () => {
    setDisplay('0');
  };

  const plusMinus = () => {
    if (display === '0') return;

    if (display.startsWith('-')) {
      setDisplay(display.substring(1));
    } else {
      setDisplay('-' + display);
    }
  };

  const percentage = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  const evaluateExpression = (expression) => {
    const tokens = expression.match(/-?\d+(?:\.\d+)?|[+\-*/]/g);
    if (!tokens) {
      throw new Error('Invalid expression');
    }

    const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
    const applyOp = (a, b, op) => {
      switch (op) {
        case '+':
          return a + b;
        case '-':
          return a - b;
        case '*':
          return a * b;
        case '/':
          return a / b;
        default:
          throw new Error('Invalid operator');
      }
    };

    const values = [];
    const ops = [];

    const flushOp = () => {
      const right = values.pop();
      const left = values.pop();
      const op = ops.pop();
      values.push(applyOp(left, right, op));
    };

    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];

      if (!isNaN(token)) {
        values.push(parseFloat(token));
      } else {
        while (
          ops.length > 0 &&
          precedence[ops[ops.length - 1]] >= precedence[token]
        ) {
          flushOp();
        }
        ops.push(token);
      }
    }

    while (ops.length > 0) {
      flushOp();
    }

    return values[0];
  };

  const calculate = () => {
    try {
      const expression = display.replace(/×/g, '*').replace(/÷/g, '/');
      const result = evaluateExpression(expression);
      setDisplay(result.toString());
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="calculator">
      <input className="display" type="text" value={display} readOnly />

      <div className="keys">
        <button className="function" onClick={clear}>
          AC
        </button>

        <button className="function" onClick={plusMinus}>
          +/-
        </button>

        <button className="function" onClick={percentage}>
          %
        </button>

        <button className="operator" onClick={() => append('÷')}>
          ÷
        </button>

        <button onClick={() => append('7')}>7</button>
        <button onClick={() => append('8')}>8</button>
        <button onClick={() => append('9')}>9</button>

        <button className="operator" onClick={() => append('×')}>
          ×
        </button>

        <button onClick={() => append('4')}>4</button>
        <button onClick={() => append('5')}>5</button>
        <button onClick={() => append('6')}>6</button>

        <button className="operator" onClick={() => append('-')}>
          −
        </button>

        <button onClick={() => append('1')}>1</button>
        <button onClick={() => append('2')}>2</button>
        <button onClick={() => append('3')}>3</button>

        <button className="operator" onClick={() => append('+')}>
          +
        </button>

        <button className="zero" onClick={() => append('0')}>
          0
        </button>

        <button onClick={() => append('.')}>.</button>

        <button className="operator" onClick={calculate}>
          =
        </button>
      </div>
    </div>
  );
}

export default App;
