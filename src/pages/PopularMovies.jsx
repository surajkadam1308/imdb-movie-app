import React, { useState, useEffect, useContext } from "react";
import { 
  Box, 
  Typography, 
  Grid, 
  CircularProgress, 
  Alert,
  Pagination,
  Container
} from "@mui/material";
import { FavoritesContext } from "../context/FavoritesContext";
import PopularMovieCard from "./PopularMovieCard";

const PopularMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoritesContext);

  // Your API key and base URL
  const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjVlMTE1MzQzNWYyODE0ODBlN2NlODg0NjViNzI4YyIsIm5iZiI6MTc1NjIwMzk1My4wNDQsInN1YiI6IjY4YWQ4YmIxMjIzNDcxNDZhODc4MmE1MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.keVCiFnjT_8SpaAPKPCEIExA-4qJdMoj10qHLarG_sg";
  const BASE_URL = "https://api.themoviedb.org/3";

  const fetchPopularMovies = async (currentPage = 1) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/movie/popular?language=en-US&page=${currentPage}`,
        {
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Accept': 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMovies(data.results);
      setTotalPages(Math.min(data.total_pages, 500)); // TMDB API limits to 500 pages
      setError(null);
    } catch (err) {
      setError(`Failed to fetch popular movies: ${err.message}`);
      console.error("Error fetching popular movies:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularMovies(page);
  }, [page]);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFavoriteToggle = (movie) => {
    const isFavorite = favorites.some(fav => fav.id === movie.id);
    
    if (isFavorite) {
      removeFromFavorites(movie.id);
    } else {
      // Add movie type for favorites context
      const movieWithType = { ...movie, media_type: 'movie' };
      addToFavorites(movieWithType);
    }
  };

  const isMovieFavorite = (movieId) => {
    return favorites.some(fav => fav.id === movieId);
  };

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '50vh' 
      }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        Popular Movies
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Page {page} of {totalPages.toLocaleString()} • {movies.length} movies
      </Typography>

      <Grid container spacing={3}>
        {movies.map((movie) => (
          <Grid item xs={12} sm={6} lg={4} key={movie.id}>
            <PopularMovieCard 
              item={movie}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={isMovieFavorite(movie.id)}
            />
          </Grid>
        ))}
      </Grid>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination 
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Container>
  );
};

export default PopularMovies;