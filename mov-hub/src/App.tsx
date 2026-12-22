import { Route, Routes, useNavigate } from "react-router";
import DirectoryPage from "./pages/DirectoryPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import SiteHeader from "./components/SiteHeader";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="rounded-3xl border border-white/10 bg-white/4 p-12 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
        404
      </p>
      <h1 className="mt-3 text-3xl font-black text-white">Page not found</h1>
      <p className="mt-3 text-zinc-400">
        The page you requested does not exist.
      </p>
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mt-6 rounded-xl bg-lime-300 px-4 py-3 text-sm font-bold text-zinc-950 transition hover:bg-lime-200"
      >
        Back to directory
      </button>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<DirectoryPage />} />
          <Route path="/movies/:movieId" element={<MovieDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer id="about" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm leading-6 text-zinc-500 sm:px-6 lg:px-8">
          <p className="font-semibold text-zinc-300">About Mov Hub</p>
          <p className="mt-2 max-w-3xl">
            Mov Hub uses the TMDB API and TMDB images to power this directory.
            This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </p>
        </div>
      </footer>
    </div>
  );
}
