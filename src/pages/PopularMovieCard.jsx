import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Tooltip,
} from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CircularProgress from "@mui/material/CircularProgress";

const PopularMovieCard = ({ item, onFavoriteToggle, isFavorite }) => {
  const imageUrl = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : "https://via.placeholder.com/500x750.png?text=No+Image";
  const title = item.title || item.name;
  const releaseDate = item.release_date || item.first_air_date;
  const voteAverage = item.vote_average ? Math.round(item.vote_average * 10) : 0;

  const handleFavoriteClick = () => {
    if (onFavoriteToggle) {
      onFavoriteToggle(item);
    }
  };

  return (
    <Card
      sx={{
        display: "flex",
        mb: 2,
        borderRadius: 2,
        boxShadow: 1,
        width: "100%",
        maxWidth: 700,
        mx: "auto",
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          sx={{ width: 120, objectFit: "cover", height: "100%" }}
          image={imageUrl}
          alt={title}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: 8,
            left: 8,
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(0, 0, 0, 0.8)",
            borderRadius: "50%",
            color: "white",
            border: "1px solid #20B2AA",
          }}
        >
          <CircularProgress
            variant="determinate"
            value={voteAverage}
            size={40}
            thickness={4}
            sx={{
              position: "absolute",
              color: voteAverage >= 70 ? "success.main" : voteAverage >= 50 ? "warning.main" : "error.main",
            }}
          />
          <Typography variant="caption" component="div" sx={{ fontSize: '0.6rem' }}>
            {voteAverage}%
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          p: 2,
        }}
      >
        <CardContent sx={{ flexGrow: 1, p: 0, "&:last-child": { pb: 0 } }}>
          <Typography component="div" variant="h6" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            {releaseDate ? new Date(releaseDate).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }) : "Release date unknown"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {item.overview ? 
              (item.overview.length > 150 ? 
                `${item.overview.substring(0, 150)}...` : 
                item.overview
              ) : 
              "No overview available"
            }
          </Typography>
        </CardContent>
        <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <IconButton size="small" aria-label="rate">
              <StarBorderIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2" color="text.secondary">Rate it!</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <Tooltip title={isFavorite ? "Remove from favorites" : "Add to favorites"}>
              <IconButton size="small" aria-label="favorite" onClick={handleFavoriteClick}>
                {isFavorite ? 
                  <FavoriteIcon fontSize="small" color="primary" /> :
                  <FavoriteBorderIcon fontSize="small" />
                }
              </IconButton>
            </Tooltip>
            <Typography variant="body2" color="text.secondary">
              {isFavorite ? "Favorite" : "Add to Favorite"}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <IconButton size="small" aria-label="add to list">
              <AddCircleOutlineIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2" color="text.secondary">Add to list</Typography>
          </Box>
        </Box>
      </Box>
    </Card>
  );
};

export default PopularMovieCard;