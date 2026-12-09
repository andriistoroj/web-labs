import Job from './Job';

const jobs = [
  {
    title: 'Технік зі збірки FPV-дронів, відповідальний за обліт',
    company: 'Miltech-компанія (серійна збірка FPV)',
    period: '05.2026 — дотепер',
    duties: [
      'Серійна збірка FPV-дронів усіх етапів: пайка, монтаж рами, прошивка (Betaflight), налаштування.',
      'Відповідальний за тестовий обліт зібраних і відремонтованих дронів — особисто облітав близько 2000 дронів.',
      'Досвід роботи з дронами-камікадзе на оптоволоконному та радіокеруванні.',
      'Швидко прогресував: за короткий строк узяв на себе відповідальність за контроль якості обльоту.',
      'Суттєво вдосконалив навички пайки та розуміння процесів серійного виробництва.',
    ],
  },
  {
    title: 'Інструктор / керівник напрямку FPV',
    company: 'Волонтерський осередок «Майстерня Журавля»',
    period: '2025 — 2026',
    duties: [
      'Волонтерська збірка та ремонт FPV-дронів для потреб оборони.',
      'Обіймав керівну посаду, навчав нових волонтерів збірці та обльоту дронів.',
      'Відповідав за тестовий обліт відремонтованих дронів перед передачею.',
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="rounded-xl bg-white dark:bg-slate-800 p-6 shadow-md transition-shadow hover:shadow-xl"
    >
      <h2 className="mb-4 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Досвід роботи
      </h2>
      {jobs.map((job) => (
        <Job
          key={job.title}
          title={job.title}
          company={job.company}
          period={job.period}
          duties={job.duties}
        />
      ))}
    </section>
  );
}

export default Experience;
