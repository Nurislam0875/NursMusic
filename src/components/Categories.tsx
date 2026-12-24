
const categories = [
  {
    name: 'Гитары',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600',
    count: '124',
  },
  {
    name: 'Барабаны',
    image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600',
    count: '48',
  },
  {
    name: 'Синтезаторы',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600',
    count: '67',
  },
  {
    name: 'Микрофоны',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600',
    count: '89',
  },
  {
    name: 'DJ',
    image: 'https://images.openai.com/static-rsc-4/ELK_Hk3kkQVP2fDx6IjQouUT2C2RmyZ9BVb7zjVXnO7rhdEbMoLmwcEAgNfLfX6dBBRmXg7ZrS_RRHtoTFhFviV26uC4ihayDcRZtllsyFLlSR6Hxp4yMwPbOP7VY7GAGL8WaaIfwZFD5o7l25RYrXzxGK_WLdHZiHCk2x2EZMDOntaiTrQ3dIJSITgvnH5t?purpose=fullsize',
    count: '36',
  },
  {
    name: 'Аксессуары',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600',
    count: '210',
  },
]

export default function Categories() {
  return (
    <section className="py-20 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-3">
              Explore collection
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Категории
            </h2>
          </div>

          <a href="#catalog" className="text-sm text-[var(--gold)] hover:underline">
            Все категории →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#catalog"
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#141414] border border-white/10 hover:border-[var(--gold)] transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg mb-1">
                  {cat.name}
                </h3>
                <p className="text-white/50 text-xs">
                  {cat.count} товаров
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
