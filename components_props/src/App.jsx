// import Movie_card from "./components/Movie_card"
import "./App.css"
import {Routes,Route,Link} from 'react-router'
import Movies from "./pages/Movies"
import FavoriteMovies from "./pages/FavoriteMovies"
import LatestMovies from './pages/LatestMovies'
import { useState } from "react"

function App() {
  const [searchInput,setSearchInput]=useState("")
      const onchangeSearchInput=(event)=>{
          setSearchInput(event.target.value)
          console.log(event.target.value)
          console.log(event.target)
          console.log(event.target)
          console.log(event.target)
      }
  
  
  return (
    <div>
    <div className='navbar'>
      <input type='search' placeholder="search" className='searchInput' onChange={onchangeSearchInput} value={searchInput}></input>
      <div >
          <Link to='/'><p>Movies</p></Link>
          <Link to='/favoriteMovies'><p>Favorite Movies</p></Link>
          <Link to='/latestMovies'><p>Latest Movies</p></Link>
      </div>
      </div>
      <Routes>
          <Route path='/' element={<Movies searchInput={searchInput}/>}/>
          <Route path='/favoriteMovies' element={<FavoriteMovies searchInput={searchInput}/>}/>
          <Route path='/latestMovies' element={<LatestMovies searchInput={searchInput}/>}/>
      </Routes>
    </div>
  )
}

export default App
