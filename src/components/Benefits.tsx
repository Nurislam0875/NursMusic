
const benefits = [
  {
    title: 'Доставка по Бишкеку',
    desc: 'Бесплатно от 5000 сом',
    image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=300',
  },
  {
    title: 'Гарантия качества',
    desc: 'Официальная гарантия на все товары',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300',
  },
  {
    title: 'Рассрочка 0%',
    desc: 'До 12 месяцев без переплат',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300',
  },
  {
    title: 'Поддержка 24/7',
    desc: 'Поможем выбрать инструмент',
    image: 'https://images.unsplash.com/photo-1525186402429-b4ff38bedec6?w=300',
  },
]

export default function Benefits() {
  return (
    <section className="py-20 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {benefits.map((item) => (
            <div
              key={item.title}
              className="group flex items-center gap-4 p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--gold)] transition-all duration-300"
            >

              {/* Benefit image */}
              <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-[#141414]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
              </div>

              {/* Benefit information */}
              <div>
                <h3 className="font-semibold mb-1 text-white group-hover:text-[var(--gold)] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
