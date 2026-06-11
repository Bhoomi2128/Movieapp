import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      // Fetching from a local JSON endpoint to simulate an API call
      const response = await axios.get('/movies.json');
      const allMovies = response.data.movies;
      
      // Filter logic to search by title, genre, or rating
      const filtered = allMovies.filter(movie => {
        const term = searchTerm.toLowerCase();
        return (
          movie.Title.toLowerCase().includes(term) ||
          movie.Genre.toLowerCase().includes(term) ||
          movie.Rating.toLowerCase().includes(term)
        );
      });

      if (filtered.length > 0) {
        setMovies(filtered);
      } else {
        setMovies([]);
        setError('No movies found matching your search.');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      // Simulate slight delay to show loading indicator
      setTimeout(() => setLoading(false), 600);
    }
  };

  return (
    <div className={`app-wrapper ${movies.length > 0 ? 'has-results' : ''}`}>
      <div className="container">
        <h1 className="title">Movie App</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {loading && <div className="status">Loading...</div>}
        {error && <div className="status error">{error}</div>}

        <div className="movie-list">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img src={movie.Poster} alt={movie.Title} className="movie-poster" />
              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p><strong>Year:</strong> {movie.Year}</p>
                <p><strong>Rating:</strong> {movie.Rating}</p>
                <p><strong>Genre:</strong> {movie.Genre}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
