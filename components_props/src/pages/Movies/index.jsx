import React from 'react'
import './index.css'
import Movie_card from '../../components/Movie_card'
// import { useState } from 'react'
const moviesList = [
  {
    name: "Home Alone",
    posterUrl: "https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg",
    genre: "Comedy",
    rating: 7.7,
  },
  {
    name: "The Hangover",
    posterUrl: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
    genre: "Comedy",
    rating: 7.7,
  },
  {
    name: "Superbad",
    posterUrl: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    genre: "Comedy",
    rating: 7.6,
  },
 
  {
    name: "Avengers: Endgame",
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    genre: "Action",
    rating: 8.4,
  },
  {
    name: "John Wick",
    posterUrl: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    genre: "Action",
    rating: 7.4,
  },
  {
    name: "Mad Max: Fury Road",
    posterUrl: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    genre: "Action",
    rating: 8.1,
  },
  {
    name: "The Dark Knight",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    genre: "Action",
    rating: 9.0,
  },
  {
    name: "Inception",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    genre: "Thriller",
    rating: 8.8,
  },
  {
    name: "Gone Girl",
    posterUrl: "https://image.tmdb.org/t/p/w500/qymaJhucquUwjpb8oiqynMeXnID.jpg",
    genre: "Thriller",
    rating: 8.1,
  },
  {
    name: "Shutter Island",
    posterUrl: "https://image.tmdb.org/t/p/w500/kve20tXwUZpu4GUX8l6X7Z4jmL6.jpg",
    genre: "Thriller",
    rating: 8.2,
  },
  {
    name: "Se7en",
    posterUrl: "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    genre: "Thriller",
    rating: 8.6,
  },
]

const Movies = (props) => {
  const {searchInput}=props

  const filterMovies=moviesList.filter((eachMovie)=>(eachMovie.name.includes(searchInput)))
  
  return (
    <div>
    
    <h1 className='heading'>Movies</h1>
    
      <div className="container">
    
      {filterMovies.map((each, index) => (
        <Movie_card details={each} key={index} />
      ))}
    </div>
    </div>
    
    
  )
}

export default Movies
