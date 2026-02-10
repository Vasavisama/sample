import React from 'react'
// import {useState} from 'react'
import Movie_card from '../../components/Movie_card'
const moviesList = [
  {
    id: 1,
    name: "Athadu",
    posterUrl: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/athadu-et00065507-1754389093.jpg",
    rating: 8.2,
    genre: "Thriller"
  },
  {
    id: 2,
    name: "Pokiri",
    posterUrl: "https://m.media-amazon.com/images/I/518pMYRaiEL._AC_UF1000,1000_QL80_.jpg",
    rating: 8.0,
    genre: "Thriller"
  },
  {
    id: 3,
    name: "Eega",
    posterUrl: "https://images.moviebuff.com/61a5e8b4-6d43-44d6-9225-bad1d7b713e3?w=600",
    rating: 7.7,
    genre: "Fantasy"
  },
  {
    id: 4,
    name: "Goodachari",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BZTRmZDQyMzctMzA2Zi00YWEzLTg1MTUtOTdhNTMyMzJiN2M5XkEyXkFqcGc@._V1_.jpg",
    rating: 7.8,
    genre: "Thriller"
  },
  {
    id: 5,
    name: "Kshanam",
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5ZDkBk2B9OdndMW24JC2ur6AD8ybXXcGGmA&s",
    rating: 8.3,
    genre: "Thriller"
  },
  {
    id: 6,
    name: "Ala Vaikunta Puramulo",
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Tg3wLDU-CGKrQRl5T5oYSj1K4Y6vHQw_eg&s",
    rating: 7.4,
    genre: "Family"
  },
  {
    id: 7,
    name: "Bommarillu",
    posterUrl: "https://upload.wikimedia.org/wikipedia/en/a/aa/Bommarillu_poster.jpg",
    rating: 8.2,
    genre: "Romance"
  },
  {
    id: 8,
    name: "Ye Maaya Chesave",
    posterUrl: "https://m.media-amazon.com/images/S/pv-target-images/4bb9216e2487f13bd3b9111090a4a614e984c8aa733bfc6665dfd5f1a0a37221.jpg",
    rating: 7.9,
    genre: "Romance"
  },
  {
    id: 9,
    name: "Attarintiki Daredi",
    posterUrl: "https://upload.wikimedia.org/wikipedia/en/5/55/Atharintiki_Daaredi_Soundtrack_Album_Cover.jpg",
    rating: 7.6,
    genre: "Family"
  },
  {
    id: 10,
    name: "Gabbar Singh",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNjRmZTU4NjYtMjgzNC00ZWY5LThlMDUtNjc4MWRiZmQzM2VmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    rating: 7.1,
    genre: "Action"
  }
]

const LatestMovies = (props) => {
     const {searchInput}=props
   
      const filterMovies=moviesList.filter((eachMovie)=>(eachMovie.name.includes(searchInput)))


    return (
    <div>
    
    <h1 className='heading'>Latest Movies</h1>
  
      <div className="container">
    
      {filterMovies.map((each, index) => (
        <Movie_card details={each} key={index} />
      ))}
    </div>
    </div>
    
    
  )
  
}

export default LatestMovies
