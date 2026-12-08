export default function SurfaceSite() {
  return (
    <div className="bg-[#0E0E10] text-neutral-100">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-3">
        <span className="text-[11px] uppercase tracking-[0.3em] text-white/70">Surface</span>
        <span className="text-[11px] uppercase tracking-[0.16em] text-white/40">Issue 342</span>
      </header>

      <article className="mx-auto max-w-[700px] px-6 py-10">
        <p className="text-[10.5px] uppercase tracking-[0.24em] text-white/40">Music</p>
        <h1 className="mt-3 font-serif text-[30px] leading-[1.15] sm:text-[40px]">
          Hanjo, by Toshio Hosokawa
        </h1>
        <p className="mt-4 text-[12px] text-white/50">
          By Naomi Ito · September 2026 · 6 minute read
        </p>

        <div className="mt-6 h-[220px] rounded-sm bg-gradient-to-br from-indigo-900 via-slate-800 to-black ring-1 ring-white/10" />

        <p className="mt-7 font-serif text-[16px] leading-[1.75] text-white/85 first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[44px] first-letter:leading-[0.85]">
          The hall is quiet before the first note, and Hosokawa lets that quiet last a little longer
          than is comfortable. Hanjo opens with breath — a shakuhachi holding a single pitch until
          the room itself seems to be listening. What follows is not a melody so much as weather
          moving through a valley.
        </p>

        <blockquote className="my-7 border-l border-white/25 pl-5 font-serif text-[18px] italic leading-relaxed text-white/75">
          “Silence is not the absence of sound,” the composer has said. “It is the room in which
          sound is allowed to live.”
        </blockquote>

        <p className="font-serif text-[16px] leading-[1.75] text-white/85">
          The string writing is restrained to the point of fragility, and the percussion — a single
          resonant plate — arrives only twice in twenty-two minutes. Both times it feels like a
          door opening somewhere out of sight.
        </p>

        <p className="mt-4 font-serif text-[16px] leading-[1.75] text-white/85">
          Recommended for a slow morning and a pair of good headphones. The recording captures the
          tail of every note, and that tail is where the piece actually lives.
        </p>

        <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-white/40">
          <span>Listening note</span>
          <span className="h-px flex-1 bg-white/10" />
          <span>18 min</span>
        </div>
      </article>
    </div>
  );
}
