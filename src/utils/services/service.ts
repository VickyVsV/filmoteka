import axios from "axios";
import type { AxiosResponse } from "axios";

const API_KEY = "673269d5f88535d17d0e4e0b26cc521d";

export interface Movie {
  id: number;
  poster_path: string;
  backdrop_path: string;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
}

export interface MovieListResponse {
  page: number;            // номер страницы
  results: Movie[];        // массив фильмов
  total_pages: number;     // всего страниц
  total_results: number;   // всего фильмов
}

export const getPopular = async (
  page: string
): Promise<AxiosResponse<MovieListResponse>> => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    page: page,
  });

  const url = `https://api.themoviedb.org/3/trending/movie/week?${searchParams}`;
  const res = await axios.get(url);
  
  return res;
};



export const getById = async (id: string): Promise<AxiosResponse<Movie[]>> => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
  });

  const url = `https://api.themoviedb.org/3/movie/${id}?${searchParams}`;
  const res = await axios.get(url);
  return res;
};

export const getByKast = async (id: string): Promise<AxiosResponse<Movie[]>> => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
  });

  const url = `https://api.themoviedb.org/3/movie/${id}/credits?${searchParams}`;
  const res = await axios.get(url);
  return res;
};

export const getByReview = async (
  id: string
): Promise<AxiosResponse<Movie[]>> => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
  });

  const url = `https://api.themoviedb.org/3/movie/${id}/reviews?${searchParams}`;
  const res = await axios.get(url);
  return res;
};

export const getByName = async (
  name: string,
  page: string
): Promise<AxiosResponse<MovieListResponse>> => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    page: page,
    query: name,
  });

  const url = `https://api.themoviedb.org/3/search/movie?${searchParams}`;
  const res = await axios.get(url);
  return res;
};

