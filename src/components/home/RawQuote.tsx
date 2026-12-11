export function RawQuote() {
  return (
    <section className="bg-ink py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <blockquote>
          <p className="font-display text-2xl font-extrabold leading-snug sm:text-3xl">
            “Mountain High has been proudly producing for RAW for over two decades.”
          </p>
          <footer className="mt-4 text-white/70">Josh Kesselman, founder of RAW</footer>
        </blockquote>
        <p className="mt-10 text-sm uppercase tracking-widest text-white/50">We also produce for</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-10 gap-y-2 font-display text-xl font-bold">
          <li>RAW</li>
          <li>Zig-Zag</li>
          <li>Smoking</li>
        </ul>
      </div>
    </section>
  );
}
