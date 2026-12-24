
export default function Hero() {
  return (
    <section className="relative min-h-[920px] h-screen flex items-center overflow-hidden bg-[#0a0a0a]">

      {/* Background atmosphere */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1a1508_0%,_#0a0a0a_70%)]" />

        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4AF37]/10 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6">

        {/* Top labels */}
        <div className="flex justify-between items-start mb-8 md:mb-12 my-30">
          <p className="text-[var(--gold)] text-xs md:text-sm tracking-[0.25em] uppercase font-medium">
            Unheard Worlds
          </p>

          <p className="text-[var(--gold)] text-xs md:text-sm tracking-[0.25em] uppercase font-medium hidden sm:block">
            Analog Dreams
          </p>
        </div>

        {/* Giant title */}
        <h1 className="text-[14vw] leading-[0.85] font-extrabold tracking-tighter text-center md:text-left mb-10">
          <span className="block text-[#E8C547]">
            NURIS
          </span>

          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#E8C547] to-[#B8962E]">
            PLAY
          </span>
        </h1>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

          {/* Description */}
          <div className="max-w-md">

            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
              Музыкальные инструменты.
              <br />
              Гитары, барабаны, студия, DJ.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">

              <a
                href="#catalog"
                className="h-12 px-8 rounded-full bg-[var(--gold)] text-black font-semibold flex items-center hover:bg-[var(--gold-hover)] transition-colors"
              >
                Каталог
              </a>

              <a
                href="#new"
                className="h-12 px-8 rounded-full border border-white/20 text-white font-medium flex items-center hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
              >
                Новинки
              </a>

            </div>
          </div>

          {/* Product preview */}
          <div className="relative w-full max-w-sm">

            <div className="group aspect-[4/3] rounded-2xl bg-[#141414] border border-white/10 overflow-hidden relative shadow-2xl">

              {/* Real guitar image */}
              <img
                src="https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=1000"
                alt="Electric guitar"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-110 transition-transform duration-700"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

              {/* Glass reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />

              {/* Product info */}
              <div className="absolute bottom-0 left-0 right-0 p-5">

                <p className="text-xs text-[var(--gold)] tracking-widest uppercase mb-1">
                  Featured
                </p>

                <p className="text-white font-semibold text-lg">
                  Fender Stratocaster
                </p>

                <p className="text-white/70 text-sm mt-1">
                  89 900 сом
                </p>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />

    </section>
  )
}
