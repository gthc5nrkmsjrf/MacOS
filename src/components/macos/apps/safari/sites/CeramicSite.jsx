const PRODUCTS = [
  { name: 'Stoneware mug', price: '$38', tint: 'from-stone-200 via-stone-300 to-stone-400' },
  { name: 'Wide serving bowl', price: '$96', tint: 'from-amber-100 via-orange-200 to-amber-400' },
  { name: 'Tall vase, ash glaze', price: '$124', tint: 'from-zinc-200 via-zinc-300 to-zinc-500' },
  { name: 'Tea cup set of two', price: '$64', tint: 'from-rose-100 via-rose-200 to-rose-400' },
  { name: 'Low planter', price: '$88', tint: 'from-lime-100 via-emerald-200 to-emerald-500' },
  { name: 'Pour-over dripper', price: '$72', tint: 'from-sky-100 via-sky-200 to-sky-400' },
];

export default function CeramicsSite() {
  return (
    <div className="bg-[#FBF7F1] text-stone-900">
      <header className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
        <span className="font-serif text-[17px] tracking-wide">Era Ceramics</span>
        <nav className="hidden items-center gap-5 text-[11.5px] uppercase tracking-[0.14em] text-stone-500 sm:flex">
          <span>Shop</span>
          <span>Studio</span>
          <span>Journal</span>
        </nav>
      </header>

      <section className="px-6 py-10 text-center">
        <p className="text-[10.5px] uppercase tracking-[0.24em] text-stone-500">Fall collection</p>
        <h1 className="mx-auto mt-3 max-w-[520px] font-serif text-[28px] leading-tight sm:text-[36px]">
          Objects for the quiet parts of the day
        </h1>
        <p className="mx-auto mt-3 max-w-[430px] text-[13px] leading-relaxed text-stone-600">
          Thrown by hand in a small studio on the coast. Each piece is glazed with ash from the
          kiln, so no two are quite alike.
        </p>
      </section>

      <section className="mx-auto grid max-w-[880px] grid-cols-2 gap-x-4 gap-y-7 px-5 pb-12 sm:grid-cols-3 sm:px-6">
        {PRODUCTS.map((product) => (
          <div key={product.name} className="group">
            <div
              className={`relative aspect-square overflow-hidden rounded-sm bg-gradient-to-br ${product.tint}`}
            >
              <div className="absolute bottom-[16%] left-1/2 h-[52%] w-[46%] -translate-x-1/2 rounded-t-[42%] rounded-b-[36%] bg-white/35 backdrop-blur-[1px]" />
              <div className="absolute inset-0 ring-1 ring-inset ring-stone-900/10" />
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="text-[12.5px] text-stone-800">{product.name}</span>
              <span className="text-[12px] text-stone-500">{product.price}</span>
            </div>
          </div>
        ))}
      </section>

      <footer className="border-t border-stone-200 px-6 py-6 text-center text-[11px] text-stone-500">
        Studio open Thursday to Sunday · 14 Harbour Lane
      </footer>
    </div>
  );
}
