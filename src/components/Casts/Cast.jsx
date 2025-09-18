import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import BudgetDetail from "../BudgetDetail/budgetDetail";

const Casts = () => {
  const { id } = useParams();
  const [casts, setCasts] = useState([]);

  const castsDetails = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
        {
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjVlMTE1MzQzNWYyODE0ODBlN2NlODg0NjViNzI4YyIsIm5iZiI6MTc1NjIwMzk1My4wNDQsInN1YiI6IjY4YWQ4YmIxMjIzNDcxNDZhODc4MmE1MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.keVCiFnjT_8SpaAPKPCEIExA-4qJdMoj10qHLarG_sg",
          },
        }
      );
      const data = await res.json();
      setCasts(data.cast || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    castsDetails();
  }, [id]);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Top Billed Cast
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        {/* Cast List */}
        <Box
          sx={{
            display: "flex",
            overflowX: "auto",
            gap: 2,
            pb: 2,
            flex: "1 1 auto",
          }}
        >
          {casts.slice(0, 10).map((actor) => (
            <Card
              key={actor.id}
              sx={{
                minWidth: 150,
                borderRadius: 2,
                bgcolor: "black",
                color: "white",
                flex: "0 0 auto",
                boxShadow: 5,
              }}
            >
              <CardMedia
                component="img"
                height="225"
                image={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={actor.name}
              />
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="subtitle2" fontWeight="bold" noWrap>
                  {actor.name}
                </Typography>
                <Typography variant="caption" color="gray" noWrap>
                  {actor.character}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Budget Details */}
        <Box sx={{ flex: "0 0 250px" }}>
          <BudgetDetail />
        </Box>
      </Box>
    </Box>
  );
};

export default Casts;
