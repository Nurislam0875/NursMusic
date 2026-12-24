export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-12 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-gold-gradient">Nuris</span>Play
            </div>
            <p className="text-sm text-[var(--muted)]">
              Магазин музыкальных инструментов в Бишкеке
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Каталог</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li><a href="#" className="hover:text-[var(--gold)]">Гитары</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Барабаны</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Синтезаторы</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Микрофоны</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Информация</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li><a href="#" className="hover:text-[var(--gold)]">О нас</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Доставка</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Оплата</a></li>
              <li><a href="#" className="hover:text-[var(--gold)]">Гарантия</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>Бишкек, Кыргызстан</li>
              <li>+996 XXX XXX XXX</li>
              <li>info@nurisplay.kg</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-[var(--muted)]">
          <p>© 2026 NurisPlay. Все права защищены.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[var(--gold)]">Instagram</a>
            <a href="#" className="hover:text-[var(--gold)]">Telegram</a>
            <a href="#" className="hover:text-[var(--gold)]">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  )
}