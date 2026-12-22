import type { ImageConfiguration } from "../types/tmdb";

const TMDB_API = "https://api.themoviedb.org/3";

type QueryValue = string | number | boolean | undefined;

export async function tmdbFetch<T>(
  path: string,
  query: Record<string, QueryValue> = {},
): Promise<T> {
  const token = import.meta.env.VITE_TMDB_READ_TOKEN;

  if (!token) {
    throw new Error(
      "TMDB token missing. Add VITE_TMDB_READ_TOKEN to your local .env file.",
    );
  }

  const url = new URL(`${TMDB_API}${path}`);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  let payload: unknown = null;

  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "status_message" in payload
        ? String(payload.status_message)
        : `TMDB request failed (${response.status})`;

    throw new Error(message);
  }

  return payload as T;
}

export function posterUrl(
  configuration: ImageConfiguration | null,
  posterPath: string | null,
): string | null {
  if (!configuration || !posterPath) {
    return null;
  }

  const { images } = configuration;
  const size = images.poster_sizes.includes("w500")
    ? "w500"
    : images.poster_sizes.at(-1);

  if (!size) {
    return null;
  }

  return `${images.secure_base_url || images.base_url}${size}${posterPath}`;
}
