import { useState } from 'react'

function App() {
  const [display, setDisplay] = useState('0')
  const [previous, setPrevious] = useState(null)
  const [operation, setOperation] = useState(null)

  const handleNumber = (num) => {
    if (display === '0') {
      setDisplay(num.toString())
    } else {
      setDisplay(display + num.toString())
    }
  }

  const handleOperation = (op) => {
    if (previous === null) {
      setPrevious(parseFloat(display))
      setDisplay('0')
    } else {
      calculate()
    }
    setOperation(op)
  }

  const calculate = () => {
    const current = parseFloat(display)
    let result
    switch (operation) {
      case '+':
        result = previous + current
        break
      case '-':
        result = previous - current
        break
      case '*':
        result = previous * current
        break
      case '/':
        result = previous / current
        break
      default:
        return
    }
    setDisplay(result.toString())
    setPrevious(null)
    setOperation(null)
  }

  const handleEquals = () => {
    if (previous !== null && operation) {
      calculate()
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPrevious(null)
    setOperation(null)
  }

  return (
    <div>
      <div>{display}</div>
      <div>
        <button onClick={() => handleNumber(7)}>7</button>
        <button onClick={() => handleNumber(8)}>8</button>
        <button onClick={() => handleNumber(9)}>9</button>
        <button onClick={() => handleOperation('/')}>/</button>
      </div>
      <div>
        <button onClick={() => handleNumber(4)}>4</button>
        <button onClick={() => handleNumber(5)}>5</button>
        <button onClick={() => handleNumber(6)}>6</button>
        <button onClick={() => handleOperation('*')}>*</button>
      </div>
      <div>
        <button onClick={() => handleNumber(1)}>1</button>
        <button onClick={() => handleNumber(2)}>2</button>
        <button onClick={() => handleNumber(3)}>3</button>
        <button onClick={() => handleOperation('-')}>-</button>
      </div>
      <div>
        <button onClick={() => handleNumber(0)}>0</button>
        <button onClick={handleClear}>C</button>
        <button onClick={handleEquals}>=</button>
        <button onClick={() => handleOperation('+')}>+</button>
      </div>
    </div>
  )
}

export default App
