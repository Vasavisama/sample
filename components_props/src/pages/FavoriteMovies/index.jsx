import React from 'react'
// import {useState} from 'react'
import Movie_card from '../../components/Movie_card';
const moviesList = [
  {
    id: 1,
    name: "RRR",
    posterUrl: "https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg",
    rating: 8.0,
    genre: "Action"
  },
  {
    id: 2,
    name: "Baahubali: The Beginning",
    posterUrl: "https://image.tmdb.org/t/p/w500/9BAjt8nSSms62uOVYn1t3C3dVto.jpg",
    rating: 8.0,
    genre: "Action"
  },
  {
    id: 3,
    name: "Baahubali: The Conclusion",
    posterUrl: "https://image.tmdb.org/t/p/w500/21sC2assImQIYCEDA84Qh9d1RsK.jpg",
    rating: 8.2,
    genre: "Action"
  },
  {
    id: 4,
    name: "Pushpa: The Rise",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNDM3N2UzM2UtMjEwMC00NGUzLThmMmQtNGMyM2VmMDA0ZWEwXkEyXkFqcGc@._V1_.jpg",
    rating: 7.6,
    genre: "Action"
  },
  {
    id: 5,
    name: "Magadheera",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMzQ0YWYyYjEtZTU2Ni00ZGZjLWJlZmQtYzliN2VlNDY0ZGE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    rating: 7.7,
    genre: "Action"
  },

  {
    id: 6,
    name: "Jersey",
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4NXqFHg2cURm5ME0oKAHaWjHhdXD1TB6xyA&s",
    rating: 8.5,
    genre: "Drama"
  },
  {
    id: 7,
    name: "Mahanati",
    posterUrl: "https://m.media-amazon.com/images/S/pv-target-images/1914efd9becacccd7a0ae0e6e99fa0a6da73d06b6318d2e474d6d9e9f75b261d.jpg",
    rating: 8.6,
    genre: "Drama"
  },
  {
    id: 8,
    name: "Rangasthalam",
    posterUrl: "https://upload.wikimedia.org/wikipedia/en/5/5d/Rangasthalam.jpg",
    rating: 8.4,
    genre: "Drama"
  },
  {
    id: 9,
    name: "Sita Ramam",
    posterUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1d/Sita_Ramam.jpg/250px-Sita_Ramam.jpg",
    rating: 8.6,
    genre: "Romance"
  },
  {
    id: 10,
    name: "Arjun Reddy",
    posterUrl: "https://707errorfilms.wordpress.com/wp-content/uploads/2017/08/27-vijay_devarakonda_arjun_reddy_movie_first_look_ultra_hd_posters_wallpapers.jpg",
    rating: 8.0,
    genre: "Romance"
  },


];
const FavoriteMovies = (props) => {
   const {searchInput}=props
    
      const filterMovies=moviesList.filter((eachMovie)=>(eachMovie.name.includes(searchInput)))


    return (
    <div>
    
    <h1 className='heading'>Favorite Movies</h1>
    
      <div className="container">
    
      {filterMovies.map((each, index) => (
        <Movie_card details={each} key={index} />
      ))}
    </div>
    </div>
    
    
  )
  
}

export default FavoriteMovies
