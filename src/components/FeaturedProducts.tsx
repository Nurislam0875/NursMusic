
const products = [
  {
    id: 1,
    title: 'Fender Player Stratocaster',
    brand: 'Fender',
    price: '89 900',
    oldPrice: '99 900',
    badge: 'Хит',
    image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=900',
  },
  {
    id: 2,
    title: 'Yamaha Stage Custom',
    brand: 'Yamaha',
    price: '124 500',
    oldPrice: null,
    badge: 'Новинка',
    image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=900',
  },
  {
    id: 3,
    title: 'Shure SM58',
    brand: 'Shure',
    price: '12 800',
    oldPrice: '14 200',
    badge: '-15%',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900',
  },
  {
    id: 4,
    title: 'Pioneer DDJ-FLX4',
    brand: 'Pioneer',
    price: '67 900',
    oldPrice: null,
    badge: 'Хит',
    image: 'https://images.unsplash.com/photo-1571266028243-d220c9c3b7f1?w=900',
  },
]

export default function FeaturedProducts() {
  return (
    <section
      id="hits"
      className="py-20 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-3">
              Our selection
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Хиты продаж
            </h2>

            <p className="text-[var(--muted)]">
              Самое популярное прямо сейчас
            </p>
          </div>

          <a
            href="#catalog"
            className="text-sm text-[var(--gold)] hover:underline"
          >
            Смотреть все →
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden hover:border-[var(--gold)] transition-all duration-500"
            >

              {/* Product image */}
              <div className="aspect-[4/3] bg-[#141414] relative overflow-hidden">

                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#D4AF37] text-black shadow-lg">
                    {product.badge}
                  </span>
                </div>

              </div>

              {/* Product information */}
              <div className="p-5">

                <p className="text-xs text-[var(--muted)] uppercase tracking-wider mb-2">
                  {product.brand}
                </p>

                <h3 className="font-semibold text-lg leading-tight mb-4 group-hover:text-[var(--gold)] transition-colors">
                  {product.title}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-5">

                  <span className="text-xl font-bold text-[var(--gold)]">
                    {product.price} сом
                  </span>

                  {product.oldPrice && (
                    <span className="text-sm text-[var(--muted)] line-through">
                      {product.oldPrice} сом
                    </span>
                  )}

                </div>

                {/* Add to cart */}
                <button
                  type="button"
                  className="w-full h-11 rounded-full bg-[var(--gold)] text-black text-sm font-semibold hover:bg-[var(--gold-hover)] hover:scale-[1.02] transition-all duration-300"
                >
                  В корзину
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
