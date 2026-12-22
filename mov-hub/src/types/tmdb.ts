export type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
};

export type TmdbMoviePage = {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
};

export type Genre = {
  id: number;
  name: string;
};

export type GenreResponse = {
  genres: Genre[];
};

export type ImageConfiguration = {
  images: {
    base_url: string;
    secure_base_url: string;
    poster_sizes: string[];
  };
};

export type MovieDetails = TmdbMovie & {
  genres: Genre[];
  runtime: number | null;
  status: string;
  tagline: string;
};
