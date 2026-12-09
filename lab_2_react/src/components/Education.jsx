function Education() {
  return (
    <section
      id="education"
      className="rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md transition-shadow hover:shadow-xl"
    >
      <h2 className="mb-3 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Освіта
      </h2>
      <h3 className="font-bold">
        <a
          href="https://lpnu.ua"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 dark:text-blue-400 hover:text-brand-700 hover:underline dark:hover:text-blue-200"
        >
          Національний університет «Львівська політехніка»
        </a>
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Інститут комп'ютерних технологій, автоматики та метрології (ІКТА)
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">Спеціальність «Кібербезпека», 2 курс</p>

      <h2 className="mb-3 mt-6 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Мови
      </h2>
      <ul className="flex flex-wrap gap-2 text-sm">
        <li className="rounded-full bg-brand-50 dark:bg-slate-700 px-3 py-1 text-brand-700 dark:text-blue-300">Українська — рідна</li>
        <li className="rounded-full bg-brand-50 dark:bg-slate-700 px-3 py-1 text-brand-700 dark:text-blue-300">Англійська — базовий рівень</li>
      </ul>
    </section>
  );
}

export default Education;
