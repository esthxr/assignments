type Props = {
  onHome?: () => void;
};

export default function SiteHeader({ onHome }: Props) {
  return (
    <header className="border-b border-white/10 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onHome?.()}
          className="flex items-center gap-3 text-left cursor-pointer"
          aria-label="Return to the Yo Mov directory"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-lime-300 text-lg font-black text-zinc-950">
            Y
          </span>
          <span>
            <span className="block text-lg font-black tracking-tight text-white">
              Mov Hub
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">
              Movie directory
            </span>
          </span>
        </button>

        <a
          href="#about"
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:border-lime-300 hover:text-lime-200"
        >
          Credits / About
        </a>
      </div>
    </header>
  );
}
