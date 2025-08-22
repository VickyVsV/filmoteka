import { SearchForm } from "../../components/SearchForm/SearchForm";
import { List } from "../../components/List/List";
import { useState } from "react";
import type { Movie } from "../../utils/services/service";
import { getByName } from "../../utils/services/service";

export const MoviePage = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleSearch = async (query: string) => {
    try {
      const res = await getByName(query, "1");
      setMovies(res.data.results); // сохраняем фильмы
    } catch (error) {
      console.error("Ошибка при поиске:", error);
    }
  };

  return (
    <>
      <h1>Movie</h1>
      <SearchForm onSubmit={handleSearch}/>
      {movies.length > 0 && <List movies={movies} />}
    </>
  );
};
