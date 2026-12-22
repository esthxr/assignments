function DirectoryPage() {
  return (
    <>
      <section className="mb-10 max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-lime-300">
          Find your next favorite
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-white sm:text-7xl">
          A better way to browse movies.
        </h1>
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <h1>Sidebar</h1>
        <h1>Content</h1>
      </div>
    </>
  );
}

export default DirectoryPage;
