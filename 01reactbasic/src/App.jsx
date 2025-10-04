import { useState } from 'react'
import './App.css'

function App() {
 
  const [counter,setCounter]= useState(1)

  const addvalue=()=>{
    setCounter(counter+1)
  }

  const removeValue=()=>{
    setCounter(counter-1)
  }

  return (
    <>
      <h1>React Zero To Hero</h1>
      <h2>Counter value : { counter}</h2>

      <button onClick={addvalue}>Add</button>
      <br />
      <br />
      <button onClick={removeValue}>Remove</button>
    
    </>
  )
}

export default App
