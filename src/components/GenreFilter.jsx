const genres = [
  { id: 28, name: "Action" },
  { id: 27, name: "Horror" },
  { id: 35, name: "Comedy" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
];

function GenreFilter({ onSelectGenre }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="flex flex-wrap gap-4">

        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => onSelectGenre(genre.id)}
            className="bg-zinc-800 hover:bg-red-600 transition-all duration-300 px-5 py-2 rounded-full"
          >
            {genre.name}
          </button>
        ))}

      </div>

    </section>
  );
}

export default GenreFilter;