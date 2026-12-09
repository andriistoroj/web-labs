import { useEffect, useState } from 'react';

const VARIANT = 18; 

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
        );
        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`);
        }
        const data = await response.json();
        setComments(data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadComments();
  }, []); 

  return (
    <section
      id="reviews"
      className="rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-xl dark:bg-slate-800"
    >
      <h2 className="mb-3 border-b-2 border-brand-500 pb-1 text-lg font-bold uppercase tracking-wide text-brand-700 dark:text-blue-300">
        Відгуки колишніх роботодавців
      </h2>

      {loading && <p>Завантаження відгуків…</p>}
      {error && <p className="text-red-600">Не вдалося завантажити відгуки: {error}</p>}

      <div className="flex flex-col gap-3">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-lg border border-slate-200 p-4 dark:border-slate-600"
          >
            <h3 className="font-bold capitalize">{comment.name}</h3>
            <p className="mb-1 text-sm text-slate-500 dark:text-slate-400">{comment.email}</p>
            <p className="text-sm">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
