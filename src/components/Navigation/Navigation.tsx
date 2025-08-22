import css from "./Navigation.module.css";
import { NavLink } from "react-router-dom";
import navigations from "../../utils/data/navigation.json";

type navItems = {
  href: string;
  title: string;
  id: number;
};

export const Navigation = () => {
  return (
    <nav className={css.nav}>
      <ul className={css.nav__list}>
        {(navigations as navItems[]).map(({ href, title, id }) => (
          <li key={id} className={css.nav__item}>
            <NavLink
              to={href}
              className={({ isActive }) =>
                isActive ? `${css.nav__link} ${css.active}` : css.nav__link
              }
            >
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
