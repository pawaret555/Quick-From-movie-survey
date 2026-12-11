
function MovieList({ movies, selectedMovie, onMovieChange }) {
    return (
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">
          เลือกหนังที่คุณชอบ
        </h2>
  
        {movies.map((movie) => (
          <label
            key={movie.title}
            className="flex items-center gap-3 mb-3 cursor-pointer"
          >
            <input
              type="radio"
              name="selectedMovie"
              value={movie.title}
              checked={selectedMovie === movie.title}
              onChange={onMovieChange}
            />
  
            <div>
              <p className="font-semibold">
                {movie.title}
              </p>
  
              <p className="text-sm text-gray-400">
                {movie.year} | {movie.director}
              </p>
            </div>
          </label>
        ))}
      </div>
    );
  }
  
  export default MovieList;
  