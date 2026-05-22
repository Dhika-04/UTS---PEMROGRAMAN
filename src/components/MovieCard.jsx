function MovieCard({ movie, onClick }) {

  const imageURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <article
      onClick={() => onClick(movie)}
      className="bg-zinc-900/80 backdrop-blur-lg rounded-2xl overflow-hidden cursor-pointer group hover:-translate-y-3 hover:scale-[1.03] transition-all duration-500 shadow-lg hover:shadow-red-500/30 border border-white/5"
    >

      <div className="overflow-hidden">

        <img
          src={imageURL}
          alt={movie.title}
          className="w-full h-[400px] object-cover group-hover:scale-125 transition-all duration-500"
        />

      </div>

      <div className="p-5">

        <h3 className="font-bold text-lg mb-3 line-clamp-1">
          {movie.title}
        </h3>

        <div className="flex justify-between text-sm text-gray-400">

          <span>
            ⭐ {movie.vote_average?.toFixed(1)}
          </span>

          <span>
            {movie.release_date}
          </span>

        </div>

      </div>

    </article>
  );
}

export default MovieCard;