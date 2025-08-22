import { useEffect, useState } from "react";
/* import { Test } from "../../components/Test/Test"; */
import { List } from "../../components/List/List";
import { getPopular } from "../../utils/services/service";
import type { Movie } from "../../utils/services/service";

export const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const load = async () => {
      const res = await getPopular("5");
      console.log(res.data);
      setMovies(res.data.results);
    };

    load();
  }, []);

  return (
    <>
      {/* <h1>Home</h1>
      <Test /> */}
      <List movies={movies}/>
    </>
  );
};
