import { createContext, useEffect, useMemo, useState } from "react";



export const FavoritesContext = createContext();


export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);
    const [type, setType] = useState('movies');

    const fetchFavorites = async () => {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/account/22243362/favorite/${type}?language=en-US&page=1&sort_by=created_at.asc?`,{
                headers: {
                    accept: "application/json",
                    "content-type" : "application/json",
                    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjVlMTE1MzQzNWYyODE0ODBlN2NlODg0NjViNzI4YyIsIm5iZiI6MTc1NjIwMzk1My4wNDQsInN1YiI6IjY4YWQ4YmIxMjIzNDcxNDZhODc4MmE1MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.keVCiFnjT_8SpaAPKPCEIExA-4qJdMoj10qHLarG_sg"
                  }
            })
            const data = await response.json();
            setFavorites(data.results);
        } catch(error){
            console.log("falied to fetch data");
        }
    }
    const movieCount = favorites.filter(item => item.media_type === 'movie').length;
    console.log(movieCount ,"movieCount")
    const favoriteCounts = useMemo(() => {
        console.log(favorites, "favorites in count")
        const movieCount = favorites.length;
        const tvCount = favorites.length;
        return { movieCount, tvCount };
    },[favorites]);

    useEffect(()=> {
        fetchFavorites();
    },[type])
  console.log(type, "type from context")
    return (
        <FavoritesContext.Provider value={{favorites, setType, favoriteCounts}}>
            {children}
        </FavoritesContext.Provider>
    )
}