import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home/Home";
import { MoviePage } from "./pages/Movie/Movie";
import { Favorite } from "./pages/Favorite/Favorite";
import { Layout } from "./components/Layout/Layout";
import { Trailers } from "./pages/Trailers/Trailers";
import { Cast } from "./pages/Cast/Cast";
import { FilmDetails } from "./pages/FilmDetails/FilmDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="movie" element={<MoviePage />} />
        <Route path="favorite" element={<Favorite />} />
        <Route path="details/:id" element={<FilmDetails />}>
          <Route path="trailers" element={<Trailers />} />
          <Route path="cast" element={<Cast />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
