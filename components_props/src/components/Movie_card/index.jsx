import "./index.css"

const Movie_card = (props) => {
  const { details } = props
  const { name, posterUrl, rating,genre } = details

  return (
    <div className="card">
      <img src={posterUrl} alt={name} />
      <h1>{name}</h1>
      <p>{genre}</p>
      <p>⭐ {rating}</p>
    </div>
  )
}

export default Movie_card
