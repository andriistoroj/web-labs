function About() {
  return (
    <section
      id="about"
      className="rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md transition-shadow hover:shadow-xl"
    >
      <h2 className="mb-3 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Про мене
      </h2>
      <div className="space-y-3 leading-relaxed">
        <p>
          Студент 2-го курсу спеціальності «Кібербезпека» Інституту комп'ютерних
          технологій, автоматики та метрології (ІКТА) Національного університету
          «Львівська політехніка». З 2025 року практично працюю з FPV-дронами: від
          пайки та прошивки (Betaflight) до складання ретрансляторів і пілотування.
        </p>
        <p>
          Особисто облітав{' '}
          <span className="rounded bg-amber-100 dark:bg-amber-800 px-1 font-semibold">
            близько 2000 дронів
          </span>
          , зокрема дрони-камікадзе на оптоволокні та радіокеруванні. Маю досвід
          серійної збірки в miltech-компанії та навчальні поїздки до бойового
          FPV-підрозділу поблизу лінії зіткнення.
        </p>
        <p>
          Маю організаторський досвід завдяки Національній скаутській організації
          «Пласт» — проведення військово-патріотичних вишколів.
        </p>
      </div>
    </section>
  );
}

export default About;
