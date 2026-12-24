
export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="text-xl font-bold tracking-tight">
          <span className="text-[var(--gold)]">Nuris</span>
          <span className="text-white">Play</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-white/50">
          <a href="#catalog" className="hover:text-[var(--gold)] transition-colors">
            Каталог
          </a>
          <a href="#hits" className="hover:text-[var(--gold)] transition-colors">
            Гитары
          </a>
          <a href="#studio" className="hover:text-[var(--gold)] transition-colors">
            Студия
          </a>
          <a href="#about" className="hover:text-[var(--gold)] transition-colors">
            О нас
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-6">

          {/* Language */}
          <button className="text-sm text-white/60 hover:text-[var(--gold)] transition-colors">
            RU
          </button>

          {/* Search icon */}
          <button
            aria-label="Поиск"
            className="text-white/60 hover:text-[var(--gold)] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>

          {/* Shopping cart */}
          <button
            aria-label="Корзина"
            className="relative text-white/60 hover:text-[var(--gold)] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
            </svg>

            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[var(--gold)] text-black text-[10px] flex items-center justify-center font-bold">
              2
            </span>
          </button>

        </div>
      </div>
    </header>
  )
}
