const skills = [
  ['FPV-дрони', 'Повна збірка «з нуля»: рама, пайка, прошивка Betaflight, налаштування, тестування'],
  ['Обліт дронів', 'Особисто облітано ~2000 дронів'],
  ['Дрони-камікадзе', 'Досвід з оптоволоконними та радіокерованими'],
  ['Пілотування', 'Впевнене керування, тестові польоти'],
  ['Радіозв\'язок', 'Принципи роботи, підбір частот'],
  ['Ретранслятори', 'Досвід збірки та налаштування'],
  ['Організація', 'Проведення військово-патріотичних вишколів в межах «Пласт»'],
];

function Skills() {
  return (
    <section
      id="skills"
      className="rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md transition-shadow hover:shadow-xl"
    >
      <h2 className="mb-3 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Ключові навички
      </h2>
      <dl className="flex flex-col gap-2">
        {skills.map(([name, description]) => (
          <div
            key={name}
            className="rounded-lg bg-brand-50 dark:bg-slate-700 p-3 transition-transform hover:-translate-y-0.5 hover:bg-blue-100 dark:hover:bg-slate-600"
          >
            <dt className="font-semibold text-brand-700 dark:text-blue-300">{name}</dt>
            <dd className="text-sm text-slate-600 dark:text-slate-300">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
