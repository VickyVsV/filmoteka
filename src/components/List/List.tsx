import type { Movie } from "../../utils/services/service";
import { ListItem } from "../ListItem/ListItem";
/* import css from "./List.module.css"; */
import * as SC from "./List.steled";

interface IProps {
  movies: Movie[];
}

export const List = ({ movies }: IProps) => {
  return (
    <>
      <SC.ListGrid>
        {movies.map(({ id, poster_path, title, vote_average }) => (
          <ListItem key={id} id={id} poster_path={poster_path} title={title} vote_average={vote_average} />
        ))}
      </SC.ListGrid>
    </>
  );
};
