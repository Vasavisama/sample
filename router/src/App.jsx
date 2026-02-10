// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import {Routes,Route,Link} from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <div className="navbar">
      <Link to='/'><p>Home</p></Link>
       <Link to='/about'><p>About</p></Link>
    </div>
    
    <Routes>
    
      <Route path='/' element={<Home/>}/>

      <Route path='/about' element={<About/>}/>
      
    </Routes>
      
    </>
  )
}

export default App
