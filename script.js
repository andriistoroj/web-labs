const VARIANT = 18;            
const MODAL_DELAY = 60000;    
const DAY_START = 7;          
const NIGHT_START = 21;      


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

function saveSystemInfo() {
  const info = collectSystemInfo();
  Object.entries(info).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      localStorage.setItem(key, String(value));
    }
  });
}

function renderStorage() {
  const list = document.getElementById('storage-list');
  list.innerHTML = '';

  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    keys.push(localStorage.key(i));
  }

  keys.sort().forEach((key) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = key + ': ';
    li.append(strong, localStorage.getItem(key)); 
    list.appendChild(li);
  });
}


async function loadReviews() {
  const list = document.getElementById('reviews-list');
  const url = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Помилка сервера: ${response.status}`);
    }
    const comments = await response.json();

    list.innerHTML = '';
    comments.forEach((comment) => {
      const card = document.createElement('article');
      card.className = 'review';

      const name = document.createElement('h3');
      name.textContent = comment.name;

      const email = document.createElement('p');
      email.className = 'review-email';
      email.textContent = comment.email;

      const text = document.createElement('p');
      text.textContent = comment.body;

      card.append(name, email, text);
      list.appendChild(card);
    });
  } catch (error) {
    list.textContent = 'Не вдалося завантажити відгуки: ' + error.message;
  }
}


function initModal() {
  const modal = document.getElementById('feedback-modal');
  const closeButton = document.getElementById('modal-close');
  const form = document.getElementById('feedback-form');

  function openModal() {
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    sessionStorage.setItem('feedbackClosed', 'true');
  }

  closeButton.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', () => {
    sessionStorage.setItem('feedbackClosed', 'true');
  });

  if (sessionStorage.getItem('feedbackClosed') !== 'true') {
    setTimeout(openModal, MODAL_DELAY);
  }
}


function getThemeByTime(date = new Date()) {
  const hours = date.getHours(); 
  return hours >= DAY_START && hours < NIGHT_START ? 'light' : 'dark';
}

function initTheme() {
  const button = document.getElementById('theme-toggle');
  let manual = false; 

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme; // <html data-theme="...">
    button.textContent = theme === 'dark' ? '☀️ Світла тема' : '🌙 Темна тема';
  }

  applyTheme(getThemeByTime());

  button.addEventListener('click', () => {
    manual = true;
    const current = document.documentElement.dataset.theme;
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  setInterval(() => {
    if (!manual) applyTheme(getThemeByTime());
  }, 60000);
}


saveSystemInfo();
renderStorage();
loadReviews();
initModal();
initTheme();
