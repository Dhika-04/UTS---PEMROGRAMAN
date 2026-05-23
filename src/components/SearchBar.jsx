function SearchBar({ search, setSearch, handleSearch }) {
  return (
    <section
      id="search"
      className="max-w-5xl mx-auto px-6 -mt-20 relative z-20">

      <form
        onSubmit={handleSearch}
        className="bg-black/40 border border-white/10 backdrop-blur-lg p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4"
      >

        <input
          type="text"
          placeholder="Search your favorite movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-white/5 outline-none border border-white/10 rounded-xl px-4 py-3 focus:border-red-500 transition-all"
        />

        <button
          className="bg-red-600 hover:bg-red-700 transition-all duration-300 px-8 py-3 rounded-xl font-semibold"
        >
          Search
        </button>

      </form>

    </section>
  );
}

export default SearchBar;