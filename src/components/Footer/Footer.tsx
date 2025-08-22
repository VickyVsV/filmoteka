import css from "./Footer.module.css";
import { NavLink } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";
import { FaReact } from "react-icons/fa";
import { RiMovie2AiFill } from "react-icons/ri";

export const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.footer__container}>
        <p className={css.footer__copyright}>
          © 2025 MovieApp. All rights reserved.
        </p>
        <p className={css.footer__author}>Made by Viktoriia Saienko</p>
        <nav className={css.footer__nav}>
          <NavLink
            to="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className={css.footer__link}
          >
            <RiMovie2AiFill /> TMDb
          </NavLink>
          <NavLink
            to="https://reactjs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className={css.footer__link}
          >
            <FaReact /> React
          </NavLink>
          <NavLink
            to="https://github.com/VickyVsV"
            target="_blank"
            rel="noopener noreferrer"
            className={css.footer__link}
          >
            <AiFillGithub /> GitHub
          </NavLink>
        </nav>
      </div>
    </footer>
  );
};
