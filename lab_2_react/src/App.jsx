import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

// Денна тема: 07:00–21:00, нічна: увесь інший час
function getThemeByTime(date = new Date()) {
  const hours = date.getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState(getThemeByTime);
  const manualRef = useRef(false); 
  useEffect(() => {
    setTheme(getThemeByTime());

    const timer = setInterval(() => {
      if (!manualRef.current) setTheme(getThemeByTime());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  function toggleTheme() {
    manualRef.current = true;
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  return (
    <div
      className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-slate-100 font-sans text-slate-800 transition-colors dark:bg-slate-900 dark:text-slate-100 dark:[color-scheme:dark]`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main className="grid gap-6 md:grid-cols-3">
          <aside className="flex flex-col gap-6 md:col-span-1">
            <Skills />
            <Education />
          </aside>

          <div className="flex flex-col gap-6 md:col-span-2">
            <About />
            <Experience />
            <Reviews />
          </div>
        </main>

        <Footer />
      </div>

      <ContactForm />
    </div>
  );
}

export default App;
