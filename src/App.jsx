import "./App.css";
import movies from "./data/movies"

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        {movies.map((movie) => {
          return (
            <div key={movie.title}>
              <img src={movie.image} alt={movie.title} />
              <h2>{movie.title}</h2>
              <p>{movie.year}</p>
              <p>{movie.runtime}</p>
              
              <ul>
                {movie.genres.map((genres) => (
                  <li key={genres}>{genres}</li>
                  ))}
              </ul>

              <p>{movie.imdbRating}</p>
              <p>{movie.imdbVotes}</p>
            </div>
          )
        }
        )}
      </section>
    </div>
  );
}

export default App;
