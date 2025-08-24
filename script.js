// Массив поддерживаемых языков с флагами
const languageFlags = [
  { code: 'ar-SA', name: 'Arabic (Saudi Arabia)', flag: '🇸🇦' },
  { code: 'cs-CZ', name: 'Czech (Czech Republic)', flag: '🇨🇿' },
  { code: 'da-DK', name: 'Danish (Denmark)', flag: '🇩🇰' },
  { code: 'de-DE', name: 'German (Germany)', flag: '🇩🇪' },
  { code: 'el-GR', name: 'Greek (Greece)', flag: '🇬🇷' },
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
  { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧' },
  { code: 'es-ES', name: 'Spanish (Spain)', flag: '🇪🇸' },
  { code: 'es-MX', name: 'Spanish (Mexico)', flag: '🇲🇽' },
  { code: 'fi-FI', name: 'Finnish (Finland)', flag: '🇫🇮' },
  { code: 'fr-CA', name: 'French (Canada)', flag: '🇨🇦' },
  { code: 'fr-FR', name: 'French (France)', flag: '🇫🇷' },
  { code: 'he-IL', name: 'Hebrew (Israel)', flag: '🇮🇱' },
  { code: 'hi-IN', name: 'Hindi (India)', flag: '🇮🇳' },
  { code: 'hu-HU', name: 'Hungarian (Hungary)', flag: '🇭🇺' },
  { code: 'it-IT', name: 'Italian (Italy)', flag: '🇮🇹' },
  { code: 'ja-JP', name: 'Japanese (Japan)', flag: '🇯🇵' },
  { code: 'ko-KR', name: 'Korean (South Korea)', flag: '🇰🇷' },
  { code: 'nl-NL', name: 'Dutch (Netherlands)', flag: '🇳🇱' },
  { code: 'no-NO', name: 'Norwegian (Norway)', flag: '🇳🇴' },
  { code: 'pl-PL', name: 'Polish (Poland)', flag: '🇵🇱' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)', flag: '🇧🇷' },
  { code: 'pt-PT', name: 'Portuguese (Portugal)', flag: '🇵🇹' },
  { code: 'ro-RO', name: 'Romanian (Romania)', flag: '🇷🇴' },
  { code: 'ru-RU', name: 'Russian (Russia)', flag: '🇷🇺' },
  { code: 'sv-SE', name: 'Swedish (Sweden)', flag: '🇸🇪' },
  { code: 'th-TH', name: 'Thai (Thailand)', flag: '🇹🇭' },
  { code: 'tr-TR', name: 'Turkish (Turkey)', flag: '🇹🇷' },
  { code: 'vi-VN', name: 'Vietnamese (Vietnam)', flag: '🇻🇳' },
  { code: 'zh-CN', name: 'Chinese (Simplified, China)', flag: '🇨🇳' },
];

// === ДОБАВЛЕНО: Привязка часовых поясов к языкам ===
languageFlags.forEach(lang => {
  if (!lang.timezone) {
    const country = lang.code.split('-')[1];
    const tzMap = {
      'SA': 'Asia/Riyadh',
      'CZ': 'Europe/Prague',
      'DK': 'Europe/Copenhagen',
      'DE': 'Europe/Berlin',
      'GR': 'Europe/Athens',
      'US': 'America/New_York',
      'GB': 'Europe/London',
      'ES': 'Europe/Madrid',
      'MX': 'America/Mexico_City',
      'FI': 'Europe/Helsinki',
      'CA': 'America/Toronto',
      'FR': 'Europe/Paris',
      'IL': 'Asia/Jerusalem',
      'IN': 'Asia/Kolkata',
      'HU': 'Europe/Budapest',
      'IT': 'Europe/Rome',
      'JP': 'Asia/Tokyo',
      'KR': 'Asia/Seoul',
      'NL': 'Europe/Amsterdam',
      'NO': 'Europe/Oslo',
      'PL': 'Europe/Warsaw',
      'BR': 'America/Sao_Paulo',
      'PT': 'Europe/Lisbon',
      'RO': 'Europe/Bucharest',
      'RU': 'Europe/Moscow',
      'SE': 'Europe/Stockholm',
      'TH': 'Asia/Bangkok',
      'TR': 'Europe/Istanbul',
      'VN': 'Asia/Ho_Chi_Minh',
      'CN': 'Asia/Shanghai'
    };
    lang.timezone = tzMap[country] || 'UTC';
  }
});

// === Функция получения времени в нужном часовом поясе ===
function getTimeInTimezone(timezone) {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'long'
  });
  const parts = formatter.formatToParts(now);

  const values = {};
  parts.forEach(part => values[part.type] = part.value);

  return {
    year: parseInt(values.year),
    month: parseInt(values.month) - 1,
    day: parseInt(values.day),
    hours: parseInt(values.hour),
    minutes: parseInt(values.minute),
    seconds: parseInt(values.second),
    weekday: ['sunday','monday','tuesday','wednesday','thursday','friday','saturday']
      .indexOf(values.weekday.toLowerCase())
  };
}

const RADIUS = 140; // Радиус круга для кнопок выбора языка

// Получаем DOM-элементы по их Id
const currentLangDisplay = document.getElementById('current-lang');
const languageDialog = document.getElementById('language-dialog');
const languageOptionsContainer = document.getElementById('language-options');
const closeButton = document.getElementById('btn-dialog-close');

// Создание карты регионов по умолчанию
const defaultRegions = languageFlags.reduce((map, lang) => {
  const baseLang = lang.code.split('-')[0]; // Извлекаем базовый язык (например, 'en' из 'en-US')
  if (!map[baseLang]) {
    map[baseLang] = lang.code; // Сохраняем язык
  }
  return map;
}, {});

// Функция определения текущей локали
function getLocale() {
  // Получаем основной язык из navigator.languages или navigator.language
  let language = (navigator.languages && navigator.languages[0]) || navigator.language || 'en-US';

  // Если язык указан коротко (например, 'en'), добавляем регион из defaultRegions
  if (language.length === 2) {
    language = defaultRegions[language] || `${language}-${language.toUpperCase()}`;
  }
  // Возвращаем язык
  return language;
}

let locale = getLocale(); // Текущая локаль

// Функция отрисовки циферблатов
function drawClockFaces() {
  // === ИСПОЛЬЗУЕМ ВРЕМЯ В ЧАСОВОМ ПОЯСЕ ВЫБРАННОГО ЯЗЫКА ===
  const lang = languageFlags.find(l => l.code === locale);
  const time = getTimeInTimezone(lang.timezone);

  const currentDate = new Date(time.year, time.month, time.day, time.hours, time.minutes, time.seconds);
  const currentDay = time.day;
  const currentMonth = time.month;
  const currentYear = time.year;
  const currentWeekday = time.weekday;
  const currentHours = time.hours;
  const currentMinutes = time.minutes;
  const currentSeconds = time.seconds;
  const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Получаем названия дней недели и месяцев для текущей локали
  const weekdayNames = Array.from({ length: 7 }, (_, i) =>
      new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(new Date(2021, 0, i + 3))
  );
  const monthNames = Array.from({ length: 12 }, (_, i) =>
      new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2021, i))
  );

  // Обрабатываем каждый циферблат
  const clockFaces = document.querySelectorAll('.clock-face');
  clockFaces.forEach(clockFace => {
    clockFace.innerHTML = ''; // Очищаем содержимое

    const clockType = clockFace.getAttribute('data-clock'); // Тип циферблата
    const numbers = parseInt(clockFace.getAttribute('data-numbers'), 10); // Количество значений
    const RADIUS = (clockFace.offsetWidth / 2) - 20; // Радиус для позиционирования
    const center = clockFace.offsetWidth / 2; // Центр циферблата

    let valueSet; // Набор значений (секунды, минуты и так далее)
    let currentValue; // Текущее значение

    // Определяем набор значений в зависимости от типа циферблата
    switch (clockType) {
      case 'seconds':
        valueSet = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
        currentValue = String(currentSeconds).padStart(2, '0');
        break;
      case 'minutes':
        valueSet = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
        currentValue = String(currentMinutes).padStart(2, '0');
        break;
      case 'hours':
        valueSet = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
        currentValue = String(currentHours).padStart(2, '0');
        break;
      case 'days':
        valueSet = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1);
        currentValue = currentDay;
        break;
      case 'months':
        valueSet = monthNames;
        currentValue = currentMonth;
        break;
      case 'years':
        valueSet = Array.from({ length: 101 }, (_, i) => 2000 + i);
        currentValue = currentYear;
        break;
      case 'day-names':
        valueSet = weekdayNames;
        currentValue = currentWeekday;
        break;
      default:
        return;
    }

    // Создаём элементы для каждого значения
    valueSet.forEach((value, i) => {
      const angle = (i * (360 / numbers)); // Угол для позиционирования
      const x = center + RADIUS * Math.cos((angle * Math.PI) / 180); // X координата
      const y = center + RADIUS * Math.sin((angle * Math.PI) / 180); // Y координата

      const element = document.createElement('span');
      element.classList.add('number');
      element.textContent = value;
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      element.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

      clockFace.appendChild(element);
    });

    // Вращаем циферблат, чтобы текущее значение было в позиции "3 часа"
    const currentIndex = valueSet.indexOf(
        typeof valueSet[0] === 'string' ? String(currentValue) : currentValue
    );
    const rotationAngle = -((currentIndex / numbers) * 360);
    clockFace.style.transform = `rotate(${rotationAngle}deg)`;
  });
}

// Функция анимации вращения циферблатов
function rotateClockFaces() {
  const clockFaces = document.querySelectorAll('.clock-face');

  const lastAngles = {}; // Хранит последние углы для каждого циферблата
  
  function updateRotations() {
    // === ПОЛУЧАЕМ ВРЕМЯ В ЧАСОВОМ ПОЯСЕ ТЕКУЩЕГО ЯЗЫКА ===
    const lang = languageFlags.find(l => l.code === locale);
    const time = getTimeInTimezone(lang.timezone);

    // Получаем текущие значения времени
    const currentSecond = time.seconds;
    const currentMinute = time.minutes;
    const currentHour = time.hours;
    const currentDay = time.day;
    const currentMonth = time.month;
    const currentYear = time.year;
    const currentWeekday = time.weekday;

    // Обрабатываем каждый элемент циферблата
    clockFaces.forEach(clockFace => {
      const clockType = clockFace.getAttribute('data-clock');
      // Получаем количество делений в каждом циферблате
      const totalNumbers = parseInt(clockFace.getAttribute('data-numbers'), 10);

      let currentValue;
      switch (clockType) {
        case 'seconds':
          currentValue = currentSecond;
          break;
        case 'minutes':
          currentValue = currentMinute;
          break;
        case 'hours':
          currentValue = currentHour;
          break;
        case 'days':
          currentValue = currentDay - 1;
          break;
        case 'months':
          currentValue = currentMonth;
          break;
        case 'years':
          currentValue = currentYear - 2000;
          break;
        case 'day-names':
          currentValue = currentWeekday; // 0 = Sunday
          break;
        default:
          return;
      }
      // Вычисляем угол поворота на каждом шаге для каждого циферблат
      const targetAngle = (360 / totalNumbers) * currentValue;

      // Получаем последний угол для плавного вращения
      const clockId = clockFace.id || clockType;
      const lastAngle = lastAngles[clockId] || 0;

      // Вычисляем минимальный угол для плавного перехода
      const delta = targetAngle - lastAngle;
      const shortestDelta = ((delta + 540) % 360) - 180;

      // Обновляем вращение
      const newAngle = lastAngle + shortestDelta;
      // Обновляем стиль элемента
      clockFace.style.transform = `rotate(${newAngle * -1}deg)`;

      // Сохраняем новый угол
      lastAngles[clockId] = newAngle;

      // Обновляем активный элемент
      const numbers = clockFace.querySelectorAll('.number');
      numbers.forEach((number, index) => {
        if (index === currentValue) {
          number.classList.add('active');
        } else {
          number.classList.remove('active');
        }
      });
    });
    
    // Запрашиваем следующий кадр анимации
    requestAnimationFrame(updateRotations);
  }

  updateRotations();
}

// Создание кнопок выбора языка
function createLanguageOptions() {
  const centerX = languageOptionsContainer.offsetWidth / 2;
  const centerY = languageOptionsContainer.offsetHeight / 2;

  // Создаём кнопки для каждого языка
  languageFlags.forEach((lang, index, arr) => {
    const angle = (index / arr.length) * 2 * Math.PI; // Угол для позиционирования
    const x = centerX + RADIUS * Math.cos(angle); // X координата
    const y = centerY + RADIUS * Math.sin(angle); // Y координата

    // Создаём элемент label
    const radioWrapper = document.createElement('label');
    radioWrapper.title = lang.name;
    radioWrapper.style.left = `${x}px`;
    radioWrapper.style.top = `${y}px`;

    // Создаём радиокнопку
    const radioInput = document.createElement('input');
    radioInput.type = 'radio';
    radioInput.name = 'language';
    radioInput.value = lang.code;

    // Помечаем текущий язык
    if (lang.code === locale) {
      radioInput.checked = true;
      radioWrapper.classList.add('active');
    }

    // Создаём элемент флага
    const flag = document.createElement('span');
    flag.classList.add('flag-icon');
    flag.innerText = lang.flag;

    // Собираем структуру
    radioWrapper.appendChild(radioInput);
    radioWrapper.appendChild(flag);
    languageOptionsContainer.appendChild(radioWrapper);

    // Обработчики событий
    radioWrapper.addEventListener('mouseover', () => showTitle(lang.name, radioWrapper));
    radioWrapper.addEventListener('mouseleave', hideTitle);
  
    // Смена языка
    radioInput.addEventListener('change', () => {
      locale = radioInput.value;
      setCurrentLangDisplay(lang);
      drawClockFaces();
      document.querySelector('label.active')?.classList.remove('active');
      radioWrapper.classList.add('active');
      closeDialog();
    });
  });
}

// Показ названия языка в центре
let titleDisplay = null;
function showTitle(languageName) {
  if (titleDisplay) {
    titleDisplay.remove();
  }
  titleDisplay = document.createElement('div');
  titleDisplay.classList.add('language-title');
  titleDisplay.textContent = languageName;
  languageOptionsContainer.appendChild(titleDisplay);
}

// Скрытие названия языка
function hideTitle() {
  if (titleDisplay) {
    titleDisplay.textContent = '';
  }
}

// Обновление отображения текущего языка
function setCurrentLangDisplay(lang) {
  currentLangDisplay.textContent = lang.flag;
  currentLangDisplay.title = lang.name;
  showTitle(lang.name);
}

// Управление диалоговым окном
function openDialog() {
  languageDialog.showModal();
  createLanguageOptions();
  addDialogCloseListener();
}

// Закрыть диалоговое окно
function closeDialog() {
  languageDialog.close();
  removeLanguageOptions();
  removeDialogCloseListener();
}

// Убрать опции выбора языка
function removeLanguageOptions() {
  languageOptionsContainer.innerHTML = '';
}

// Добавляем обработчики событий для кликов снаружи поля выбора 
function addDialogCloseListener() {
  languageDialog.addEventListener('click', closeDialogOnClickOutside);
}

function removeDialogCloseListener() {
  languageDialog.removeEventListener('click', closeDialogOnClickOutside);
}

// Закрытие диалога при клике вне его области
function closeDialogOnClickOutside(e) {
  if (e.target === languageDialog) {
    closeDialog();
  }
}

// Обработчики событий
closeButton.addEventListener('click', closeDialog);
currentLangDisplay.addEventListener('click', openDialog);

// Инициализация
drawClockFaces();
rotateClockFaces();
setCurrentLangDisplay(languageFlags.find(lang => lang.code === locale));