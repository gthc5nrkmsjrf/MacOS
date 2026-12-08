const STEPS = [
  {
    title: 'Paso Uno: Prepara la masa',
    body: `Pela las patatas y córtalas en láminas finas, de medio centímetro más o menos. Pela la cebolla y córtala en juliana. En una sartén amplia con aceite de oliva suave, pocha las patatas y la cebolla a fuego medio-bajo durante veinte minutos, sin que lleguen a dorarse. Escurre bien y reserva el aceite.`,
  },
  {
    title: 'Paso Dos: Deja reposar',
    body: `Bate los huevos en un bol grande con una pizca de sal. Añade las patatas y la cebolla escurridas y mezcla con cuidado. Deja reposar la mezcla al menos quince minutos: la patata absorbe el huevo y la tortilla queda más jugosa.`,
  },
  {
    title: 'Paso Tres: Cuaja',
    body: `Calienta dos cucharadas del aceite reservado en una sartén antiadherente de veinticuatro centímetros. Vierte la mezcla y cuaja a fuego medio durante cuatro minutos. Ayudándote de un plato, dale la vuelta y cuaja dos minutos más. Debe quedar tierna por dentro.`,
  },
];

export default function RecipeSite() {
  return (
    <div className="bg-[#E0D9B7] text-[#2E2A1F]">
      <div className="mx-auto max-w-[660px] px-6 py-10 sm:px-8">
        <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#7A7157]">Kitchen Notes</p>
        <h1 className="mt-3 font-serif text-[28px] leading-tight sm:text-[34px]">
          Tortilla de patatas, slowly
        </h1>
        <p className="mt-3 text-[12px] text-[#6B6249]">
          Serves four · 45 minutes · One pan, one plate, patience
        </p>

        <div className="my-7 h-px bg-[#c6bd9a]" />

        {STEPS.map((step, index) => (
          <section key={step.title} className="mb-6">
            <h2 className="font-serif text-[19px] text-[#2E2A1F]">{step.title}</h2>
            <p className="mt-2 text-[14px] leading-[1.8] text-[#3B3526]">{step.body}</p>
            {index < STEPS.length - 1 && <div className="mt-6 h-px bg-[#c6bd9a]/70" />}
          </section>
        ))}

        <div className="mt-8 rounded-md border border-[#c6bd9a] bg-[#EAE4C9] px-4 py-3">
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#7A7157]">Note</div>
          <p className="mt-1 text-[13px] leading-relaxed text-[#3B3526]">
            A wide pan and a generous amount of oil are the two things that separate a good tortilla
            from a dry one. Do not rush the poaching.
          </p>
        </div>
      </div>
    </div>
  );
}
