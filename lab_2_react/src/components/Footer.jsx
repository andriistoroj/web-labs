import { useEffect, useState } from 'react';

function collectSystemInfo() {
  const info = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    languages: (navigator.languages || []).join(', '),
    vendor: navigator.vendor,
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
    hardwareConcurrency: navigator.hardwareConcurrency,
    deviceMemory: navigator.deviceMemory,
    screenSize: `${screen.width}x${screen.height}`,
    windowSize: `${window.innerWidth}x${window.innerHeight}`,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };

  if (navigator.userAgentData) {
    info.uaPlatform = navigator.userAgentData.platform;
    info.uaMobile = navigator.userAgentData.mobile;
    info.uaBrands = navigator.userAgentData.brands
      .map((b) => `${b.brand} ${b.version}`)
      .join(', ');
  }
  return info;
}

function Footer() {
  const [storage, setStorage] = useState({});

  useEffect(() => {
    // 1. зчитуємо дані про систему і браузер та зберігаємо в localStorage
    const info = collectSystemInfo();
    Object.entries(info).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        localStorage.setItem(key, String(value));
      }
    });

    // 2. зчитуємо ВСЕ, що є в localStorage, і кладемо в стан
    const stored = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      stored[key] = localStorage.getItem(key);
    }
    setStorage(stored);
  }, []); // [] — виконати один раз після першого рендеру

  return (
    <footer className="rounded-xl border-t-4 border-amber-500 bg-white p-4 text-center text-sm text-slate-500 shadow-md dark:bg-slate-800 dark:text-slate-400">
      <p>© 2026 Сторожук Андрій Ігорович</p>

      <h3 className="mb-2 mt-4 font-bold text-brand-700 dark:text-blue-300">
        Інформація про систему (localStorage)
      </h3>
      <ul className="space-y-1 break-words text-left text-xs">
        {Object.keys(storage)
          .sort()
          .map((key) => (
            <li
              key={key}
              className="border-b border-dotted border-slate-300 pb-1 dark:border-slate-600"
            >
              <strong>{key}:</strong> {storage[key]}
            </li>
          ))}
      </ul>
    </footer>
  );
}

export default Footer;
