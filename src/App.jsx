import React from 'react'
import { useState } from 'react'
const App = () => {

const [count, setcount] = useState(0)

const increment = () => setcount(count+1)
const decrement = () => {

  if(count>0){
    setcount(count-1)
  }
}

const reset = () => setcount(0);



  return (
    <>
    <h1>Counter App</h1>

    <h2>{count}</h2>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    <button onClick={reset}>reset</button>
    </>



  )
}

export default App