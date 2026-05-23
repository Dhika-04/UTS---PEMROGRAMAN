import MovieCard from "./MovieCard";

function MovieList({movies, onMovieClick, title}) {
  return (
    <section 
      id="trending"
      className="max-w-7xl mx-auto px-6 py-20">

      <h2 className="text-3xl font-bold mb-10">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={onMovieClick}
          />
        ))}

      </div>

    </section>
  );
}

export default MovieList;