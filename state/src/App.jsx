
import './App.css'
import {useState} from 'react'
function App() {
 const [count , setCount]=useState(0)
 const onIncrease=()=>{
  setCount(pre=>pre+1)
 }
 const onDecrease=()=>{
  setCount(pre=>pre-1)
 }

  return (
    <div>
      <h1>Count {count}</h1>
      <button onClick={onIncrease}>Increase</button>
      <button onClick={onDecrease}>Decrease</button>
    </div>
  )
}

export default App
