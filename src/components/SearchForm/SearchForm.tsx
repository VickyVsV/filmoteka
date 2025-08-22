import styles from "./SearchForm.module.css";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface Props {
  onSubmit: (query: string) => void;
}

export const SearchForm = ({ onSubmit }: Props) => {
  const [query, setQuery] = useState(""); // создаём состояние для текста

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value); // обновляем состояние при вводе
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Search query:", query);
    onSubmit(query.trim());
  };

  return (
    <>
      <form
        className={styles.form}
        onSubmit={handleSubmit} /*  action={handleSubmit} */
      >
        <input
          className={styles.input}
          type="text"
          name="query"
          value={query}
          onChange={handleChange}
          /* autoComplete="off" */
          placeholder="Search movies..."
          autoFocus
        />
        <button className={styles.button} type="submit">
          Search
        </button>
      </form>
    </>
  );
};
