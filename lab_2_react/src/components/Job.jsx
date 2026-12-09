function Job({ title, company, period, duties }) {
  return (
    <article className="mb-6 border-l-4 border-brand-500 py-1 pl-4 last:mb-0">
      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mb-2 text-sm text-brand-600 dark:text-blue-400">
        <em>{company}</em> — {period}
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {duties.map((duty, index) => (
          <li key={index}>{duty}</li>
        ))}
      </ul>
    </article>
  );
}

export default Job;
