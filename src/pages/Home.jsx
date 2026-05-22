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

        <GenreFilter onSelectGenre={handleGenre} />

        {loading ? (
          <Loading />
        ) : error ? (
          <p className="text-center text-red-500 py-20">
            {error}
          </p>
        ) : movies.length === 0 ? (
          <p className="text-center py-20">
            No movies found.
          </p>
        ) : (
          <MovieList
            movies={movies}
            onMovieClick={setSelectedMovie}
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