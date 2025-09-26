import TopMovies from "./components/Hero/TopMovies";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HeroSlider from "./components/HeroSlider/HeroSlider";
import { Route, Routes } from "react-router-dom";
import { DetailsPage } from "./components/DetailsPage/DeatilsPage";
import Header from "./components/hero/Header";
import { createContext, useState } from "react";
import LoginPage from "./Login";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import Favorite from "./pages/Favorite";
import AlldetailspageM from "./components/AlldetailspageM/AlldetailspageM";
import PopularMovies from "./pages/PopularMovies"

export const UserContext = createContext();

function App() {
  const [user, setUser] = useState({name: "krishna", age: 26})

  const [tab, setTab] = useState(1)
  const tabChange = () => {
    setTab(2)
  }

 const data1 = "234"

  
  return (
    <>
   <AuthProvider>
    <FavoritesProvider>
    {/* <Header /> */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <LoginPage />
            </>
          }
        />
         <Route path="/home" element={<div>
          <Header /><TopMovies type="movie"/>
         </div>} />

        {/* <Route path="/details/:id" element={<AlldetailspageM />} /> */}
      
<Route path="/details/:media_type/:id" element={<AlldetailspageM />} />
        <Route path="/popular" element={<PopularMovies />} />
        <Route path="/favorite" element={<div><Header /> <Favorite/></div>} />
      </Routes>
      </FavoritesProvider>
      </AuthProvider>
     
    </>
  );
}

export default App;