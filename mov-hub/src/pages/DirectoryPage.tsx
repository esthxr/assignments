import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import FilterSidebar, { type MovieFilters } from "../components/FilterSidebar";
// import MovieCard from "../components/MovieCard";
import { posterUrl, tmdbFetch } from "../lib/tmdb";
import type {
  GenreResponse,
  ImageConfiguration,
  TmdbMovie,
  TmdbMoviePage,
} from "../types/tmdb";

const defaultFilters: MovieFilters = {
  query: "",
  genreId: "",
  year: "",
  sortBy: "popularity.desc",
};

const MAX_TMDB_PAGE = 500;

const validSorts = new Set([
  "popularity.desc",
  "vote_average.desc",
  "primary_release_date.desc",
  "title.asc",
]);

function filtersFromUrl(searchParams: URLSearchParams): MovieFilters {
  const sortBy = searchParams.get("sort") ?? "";

  return {
    query: searchParams.get("q") ?? "",
    genreId: searchParams.get("genre") ?? "",
    year: searchParams.get("year") ?? "",
    sortBy: validSorts.has(sortBy) ? sortBy : defaultFilters.sortBy,
  };
}

function pageFromUrl(searchParams: URLSearchParams): number {
  const page = Number(searchParams.get("page"));
  return Number.isInteger(page) && page > 0 ? page : 1;
}

function setOptionalParam(
  searchParams: URLSearchParams,
  name: string,
  value: string,
  defaultValue = "",
) {
  if (value && value !== defaultValue) {
    searchParams.set(name, value);
  } else {
    searchParams.delete(name);
  }
}

export default function DirectoryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [genres, setGenres] = useState<GenreResponse["genres"]>([]);
  const [imageConfiguration, setImageConfiguration] =
    useState<ImageConfiguration | null>(null);
  const [movies, setMovies] = useState<TmdbMovie[]>([]);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const filters = useMemo(() => filtersFromUrl(searchParams), [searchParams]);
  const page = pageFromUrl(searchParams);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      tmdbFetch<GenreResponse>("/genre/movie/list", { language: "en" }),
      tmdbFetch<ImageConfiguration>("/configuration"),
    ])
      .then(([genreData, configuration]) => {
        if (cancelled) return;

        setGenres(genreData.genres);
        setImageConfiguration(configuration);
      })
      .catch((error: Error) => {
        if (!cancelled) setErrorMessage(error.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const query = filters.query.trim();
    const request = query
      ? tmdbFetch<TmdbMoviePage>("/search/movie", {
          include_adult: false,
          language: "en-US",
          page,
          primary_release_year: filters.year || undefined,
          query,
        })
      : tmdbFetch<TmdbMoviePage>("/discover/movie", {
          include_adult: false,
          language: "en-US",
          page,
          primary_release_year: filters.year || undefined,
          sort_by: filters.sortBy,
          with_genres: filters.genreId || undefined,
        });

    request
      .then((data) => {
        if (cancelled) return;

        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages, MAX_TMDB_PAGE));
      })
      .catch((error: Error) => {
        if (cancelled) return;

        setMovies([]);
        setTotalPages(1);
        setErrorMessage(error.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filters, page]);

  const handleSearchSubmit = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    const nextParams = new URLSearchParams(searchParams);
    setOptionalParam(nextParams, "q", trimmedQuery);
    nextParams.delete("page");

    setLoading(true);
    setErrorMessage("");

    setSearchParams(nextParams);
  };

  const handleFilterChange = (
    name: "genreId" | "sortBy" | "year",
    value: string,
  ) => {
    const nextParams = new URLSearchParams(searchParams);
    const paramName =
      name === "genreId" ? "genre" : name === "sortBy" ? "sort" : "year";

    const defaultValue = name === "sortBy" ? defaultFilters.sortBy : "";
    setOptionalParam(nextParams, paramName, value, defaultValue);
    nextParams.delete("page");

    setLoading(true);
    setErrorMessage("");

    setSearchParams(nextParams);
  };

  const handleReset = () => {
    setLoading(true);
    setErrorMessage("");
    setSearchParams(new URLSearchParams());
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return;

    const nextParams = new URLSearchParams(searchParams);
    if (nextPage === 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(nextPage));
    }

    setLoading(true);
    setErrorMessage("");

    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectMovie = (movieId: number) => {
    navigate(`/movies/${movieId}`, {
      state: { from: `${location.pathname}${location.search}` },
    });
  };

  return (
    <>
      <section className="mb-10 max-w-3xl">
        <h1 className="text-5xl font-black tracking-tight text-white sm:text-7xl">
          A better way to browse movies.
        </h1>
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <FilterSidebar
          filters={filters}
          genres={genres}
          page={page}
          totalPages={totalPages}
          loading={loading}
          onFilterChange={handleFilterChange}
          onSearchSubmit={handleSearchSubmit}
          onReset={handleReset}
          onPageChange={handlePageChange}
        />

        <section aria-labelledby="directory-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-zinc-500">
                {filters.query
                  ? `Search results for “${filters.query}”`
                  : "Discover movies"}
              </p>
              <h2
                id="directory-heading"
                className="mt-1 text-2xl font-bold text-white"
              >
                {loading
                  ? "Finding titles..."
                  : `${movies.length} movies on this page`}
              </h2>
            </div>
            {filters.query && (
              <span className="rounded-full bg-lime-300/10 px-3 py-1.5 text-xs font-bold text-lime-200">
                TMDB search
              </span>
            )}
          </div>

          {errorMessage && (
            <div
              className="mb-6 rounded-2xl border border-red-400/30 bg-red-400/10 p-5 text-sm leading-6 text-red-100"
              role="alert"
            >
              {errorMessage}
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, index) => (
                <div
                  key={index}
                  className="aspect-2/3 animate-pulse rounded-3xl bg-white/5"
                />
              ))}
            </div>
          )}

          {!loading && !errorMessage && movies.length === 0 && (
            <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center">
              <h3 className="text-xl font-bold text-white">No movies found</h3>
              <p className="mt-2 text-sm text-zinc-500">
                Try a different title or reset the Movie Directory filters.
              </p>
            </div>
          )}

          {!loading && !errorMessage && movies.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  poster={posterUrl(imageConfiguration, movie.poster_path)}
                  onSelect={handleSelectMovie}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
