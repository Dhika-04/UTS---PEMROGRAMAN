import { motion } from "framer-motion";

function MovieModal({ movie, onClose }) {

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">

      <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-zinc-900 max-w-4xl w-full rounded-2xl overflow-hidden relative"
        >

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-3xl"
        >
          ✕
        </button>

        <img
          src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-[300px] object-cover"
        />

        <div className="p-6">

          <h2 className="text-4xl font-bold mb-4">
            {movie.title}
          </h2>

          <p className="text-gray-300 mb-6">
            {movie.overview}
          </p>

          <div className="flex flex-wrap gap-6 text-gray-400">

            <span>
              ⭐ Rating: {movie.vote_average?.toFixed(1)}
            </span>

            <span>
              🔥 Popularity: {Math.round(movie.popularity)}
            </span>

            <span>
              📅 {movie.release_date}
            </span>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default MovieModal;