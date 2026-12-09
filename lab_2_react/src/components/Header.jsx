function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <header className="rounded-2xl bg-linear-to-r from-brand-700 to-brand-500 p-8 text-white shadow-lg dark:from-slate-950 dark:to-brand-700">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-2 font-display text-3xl font-bold uppercase tracking-wide md:text-4xl">
            Сторожук Андрій Ігорович
          </h1>
          <p className="text-lg opacity-90">
            Технік зі збірки FPV-дронів · Студент спеціальності «Кібербезпека»
          </p>
          <p className="mt-3 text-sm">
            Львів ·{' '}
            <a
              href="mailto:andrikost284@gmail.com"
              className="underline transition-colors hover:text-amber-300"
            >
              andrikost284@gmail.com
            </a>
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="cursor-pointer rounded-lg border border-white/50 bg-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white/30"
        >
          {isDark ? '☀️ Світла тема' : '🌙 Темна тема'}
        </button>
      </div>
    </header>
  );
}

export default Header;
