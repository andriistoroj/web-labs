import { useEffect, useState } from 'react';

const FORM_ENDPOINT = 'https://formspree.io/f/mnpdzrgp';
const DELAY = 60000; 

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-600 dark:bg-slate-700';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('feedbackClosed') === 'true') return;

    const timer = setTimeout(() => setIsOpen(true), DELAY);
    return () => clearTimeout(timer); 
  }, []);

  function handleClose() {
    sessionStorage.setItem('feedbackClosed', 'true');
    setIsOpen(false);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
        onClick={(e) => e.stopPropagation()} // клік усередині вікна його не закриває
      >
        <h2 id="contact-title" className="mb-4 text-xl font-bold text-brand-700 dark:text-blue-300">
          Зворотний зв'язок
        </h2>

        <form
          action={FORM_ENDPOINT}
          method="POST"
          onSubmit={() => sessionStorage.setItem('feedbackClosed', 'true')}
        >
          <div className="mb-3">
            <label htmlFor="name" className="mb-1 block text-sm font-semibold">Ім'я</label>
            <input id="name" name="name" type="text" required placeholder="Ваше ім'я" className={inputClass} />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email</label>
            <input id="email" name="email" type="email" required placeholder="name@example.com" className={inputClass} />
          </div>

          <div className="mb-3">
            <label htmlFor="phone" className="mb-1 block text-sm font-semibold">Номер телефону</label>
            <input id="phone" name="phone" type="tel" placeholder="+380 XX XXX XX XX" className={inputClass} />
          </div>

          <div className="mb-4">
            <label htmlFor="message" className="mb-1 block text-sm font-semibold">Повідомлення</label>
            <textarea id="message" name="message" rows="4" required placeholder="Ваш текст…" className={inputClass} />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700"
            >
              Надіслати
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
            >
              Закрити
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
