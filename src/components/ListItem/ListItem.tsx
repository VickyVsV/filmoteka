/* import css from "./ListItem.module.css"; */
import { FaStar } from "react-icons/fa"; //звездочка для рейтинга
import * as SC from "./ListItem.steled";
import { NavLink } from "react-router-dom";
/* {ListItemGrid, ListItemPoster, ListItemInfo, ListItemTitle, ListItemRating} */
interface IProps {
  id: number;
  poster_path: string;
  title: string;
  vote_average: number;
}

export const ListItem = ({ id, poster_path, title, vote_average }: IProps) => {
  return (
    <SC.ListItemGrid key={id}>
      <NavLink to={`/details/${id}`}>
        <SC.ListItemPoster
          src={`https://image.tmdb.org/t/p/original/${poster_path}`}
          alt={`${title}`}
          width={400}
        />
        <SC.ListItemInfo>
          <SC.ListItemTitle>{title}</SC.ListItemTitle>
          <SC.ListItemRating>
            <FaStar color="#f5c518" /> {vote_average.toFixed(1)}
          </SC.ListItemRating>
        </SC.ListItemInfo>
      </NavLink>
    </SC.ListItemGrid>
  );
};
