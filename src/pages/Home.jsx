import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MovieList from "../components/MovieList";
import MovieModal from "../components/MovieModal";
import Loading from "../components/Loading";
import Footer from "../components/Footer";

import {
  fetchTrendingMovies,
  searchMovies,
  fetchMoviesByGenre,
} from "../services/api";

function Home() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(null);

  const getTrendingMovies = async () => {

    try {

      setLoading(true);

      const data = await fetchTrendingMovies();

      setMovies(data);

    } catch (err) {

      setError("Failed to fetch movies.");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    getTrendingMovies();
  }, []);

  const handleSearch = async (e) => {

    e.preventDefault();

    if (!search.trim()) return;

    try {

      setLoading(true);

      const data = await searchMovies(search);

      setMovies(data);

    } catch (err) {

      setError("Movie not found.");

    } finally {

      setLoading(false);

    }
  };

  const handleGenre = async (genreId) => {
     setSelectedGenre(genreId);

    try {

      setLoading(true);

      const data = await fetchMoviesByGenre(genreId);

      setMovies(data);

    } catch (err) {

      setError("Failed to fetch genre.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <SearchBar
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

        <GenreFilter
          onSelectGenre={handleGenre}
          selectedGenre={selectedGenre}
        />

        {loading ? (
          <Loading />
        ) : error ? (
          <p className="text-center text-red-500 py-20">
            {error}
          </p>
        ) : movies.length === 0 ? (
          <div className="text-center py-20">

              <h2 className="text-3xl font-bold mb-4">
                🎬 Movie Not Found
              </h2>

              <p className="text-gray-400">
                Try searching with another keyword.
              </p>

            </div>
        ) : (
          <MovieList
            movies={movies}
            onMovieClick={setSelectedMovie}
            title={
              search
                ? `Search Results for "${search}"`
                : "🔥 Trending Movies"
            }
          />
        )}

        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />

      </main>

      <Footer />
    </>
  );
}

export default Home;