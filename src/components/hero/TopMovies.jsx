import { useContext, useEffect, useState } from "react";
import MovieCard from "../Card/MovieCard";
import { Box, Typography, Button } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import Slider from "react-slick";
import Favorite from "@mui/icons-material/Favorite";
import { FavoritesContext } from "../../context/FavoritesContext";

const TopMovies = ({data1}) => {
  const [movies, setMovies] = useState([]);
  const [details, setDetails] = useState([]);
  const [activeTab, setActiveTab] = useState("movie"); // Default tab is "movie"
  const {favorites} = useContext(FavoritesContext)
  console.log(favorites, "favorite")

  const fetchPopularContent = async (type) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/${type}/popular?api_key=d22e246210cc9bf2d5cae061692dd20c&language=en-US`
      );
      const result = await response.json();
      console.log(result, `Popular ${type}`);
      setMovies(result.results);
    } catch (error) {
      console.error(`Failed to fetch popular ${type}:`, error);
    }
  };

  useEffect(() => {
    fetchPopularContent(activeTab);
  }, [activeTab]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  console.log(movies, "content");

  return (
    <Box sx={{ padding: "20px 0" }}>
      {/* Header with Tabs */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, marginBottom: 3 }}>
        <Typography variant="h5" sx={{ color: "black", fontWeight: "bold" }}>
          Free To Watch
        </Typography>
        
        {/* Tab Buttons */}
        <Box sx={{ 
          display: "flex", 
          backgroundColor: "#f5f5f5",
          borderRadius: "25px",
          padding: "4px",
          border: "1px solid #e0e0e0"
        }}>
          <Button
            onClick={() => setActiveTab("movie")}
            sx={{
              backgroundColor: activeTab === "movie" ? "#0d253f" : "transparent",
              color: activeTab === "movie" ? "white" : "#666",
              borderRadius: "20px",
              textTransform: "capitalize",
              fontWeight: "600",
              padding: "8px 24px",
              minWidth: "80px",
              border: "none",
              "&:hover": {
                backgroundColor: activeTab === "movie" ? "#0d253f" : "rgba(0, 0, 0, 0.05)"
              }
            }}
          >
            Movies
          </Button>
          
          <Button
            onClick={() => setActiveTab("tv")}
            sx={{
              backgroundColor: activeTab === "tv" ? "#0d253f" : "transparent",
              color: activeTab === "tv" ? "white" : "#666",
              borderRadius: "20px",
              textTransform: "capitalize",
              fontWeight: "600",
              padding: "8px 24px",
              minWidth: "60px",
              border: "none",
              "&:hover": {
                backgroundColor: activeTab === "tv" ? "#0d253f" : "rgba(0, 0, 0, 0.05)"
              }
            }}
          >
            TV
          </Button>
        </Box>
      </Box>

      {/* Content Slider */}
      <Box>
        <Slider {...settings}>
          {movies.map((item) => (
            <MovieCard
              key={item.id}
              img={item.poster_path}
              title={activeTab === "movie" ? item.original_title : item.original_name}
              rating={item.vote_average}
              id={item.id}
              genre={item.genre_ids}
              media_type={activeTab}
              data1={data1}
            />
          ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default TopMovies;