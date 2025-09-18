import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { ToggleButton, Box, Typography, Grid } from "@mui/material";

// Make sure to create and import the FavoriteCard component
import FavoriteCard from "./FavoriteCard"; 

const Favorite = () => {
    const { favorites, setType, favoriteCounts } = useContext(FavoritesContext);
    console.log(favoriteCounts, "favorite from favorite page");

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Favorite Page
            </Typography>

            <Box sx={{ mb: 2 }}>
                <ToggleButton onClick={() => setType("movies")}>
                    Movies ({favoriteCounts.movieCount})
                </ToggleButton>
                <ToggleButton onClick={() => setType("tv")}>
                    Tv Shows ({favoriteCounts.tvCount})
                </ToggleButton>
            </Box>

            <Grid container spacing={2}>
                {favorites && favorites.length > 0 ? (
                    favorites.map((item) => (
                        <Grid item xs={12} sm={6} md={4} key={item.id}>
                            <FavoriteCard item={item} />
                        </Grid>
                    ))
                ) : (
                    <Box sx={{ p: 3, textAlign: "center", width: "100%" }}>
                        <Typography variant="h6" color="text.secondary">
                            No favorites added yet.
                        </Typography>
                    </Box>
                )}
            </Grid>
        </Box>
    );
};

export default Favorite;