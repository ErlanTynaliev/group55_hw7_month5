import React from 'react'
import './style.css'
import {useRef, useState} from 'react'

const Counter = () => {

  const number = useRef(0);

  // const decrement_fn = () => {
  //   number.current = number.current - 1;
  // }
  // const increment_fn = () => {   
  //   number.current += 1;
  // }
  
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2 style = {{marginTop: 50}}>Счётчик</h2>
    <div style={{display: 'flex', gap: 20, justifyContent: 'center', marginTop: 30}}>
      <button onClick={() => setCount(number.current = number.current - 1)}>-</button>
      <h1>{count}</h1>
      <button onClick={() => setCount(number.current = number.current + 1)}>+</button>
    </div>
    </div>
  )
}

export default Counter
