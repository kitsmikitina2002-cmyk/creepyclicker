// --- Находим все на странице ---
const clickerButton = document.getElementById('clicker-btn');
const scoreDisplay = document.getElementById('score');
const bonusButton = document.getElementById('bonus-btn');

// --- Инициализация Telegram App ---
// (Убедитесь, что <script src="https://telegram.org/js/telegram-web-app.js"></script> есть в HTML)
const tg = window.Telegram.WebApp;
tg.ready();

// --- Переменные ---
let score = 0;
let clickValue = 1; // Сколько даем за 1 тап

// --- 
// !! ЛОГИКА ТАПА (КЛИКА) !!
// ---
// "Слушаем" нажатие на кнопку (тыкву)
clickerButton.addEventListener('click', (event) => {
    
    // 1. Увеличиваем счет в памяти
    score = score + clickValue;
    
    // 2. Показываем новый счет на экране (в блоке "ТВОИ РОБУКСЫ")
    scoreDisplay.innerText = score;
    
    // 3. Вызываем анимацию летящей SVG-картинки
    showFloatingRobuxSVG(event);
});


// --- 
// !! АНИМАЦИЯ (с SVG) !!
// ---
function showFloatingRobuxSVG(event) {
    
    // 1. Создаем элемент 'img' (картинку)
    const robuxIcon = document.createElement('img');
    
    // 2. Указываем ПУТЬ к твоей картинке
    // (Убедитесь, что 'images/robux.svg' лежит в той же папке, что и index.html)
    robuxIcon.src = 'images/robux.svg'; 
    
    // 3. Добавляем CSS-класс для анимации полета ('floating-animation')
    // (Убедитесь, что этот класс есть в твоем style.css)
    robuxIcon.classList.add('floating-animation');
    
    // 4. Добавляем картинку на страницу
    document.body.appendChild(robuxIcon);
    
    // --- Позиционирование ---
    // Появляется там, где ты нажал (с небольшим случайным сдвигом)
    const randomX = Math.random() * 60 - 30; // от -30px до +30px
    
    robuxIcon.style.left = (event.pageX + randomX) + 'px';
    robuxIcon.style.top = (event.pageY - 40) + 'px';
    
    // --- Уборка ---
    // Убираем картинку со страницы через 1.5 секунды (когда она улетела)
    setTimeout(() => {
        robuxIcon.remove();
    }, 1500);
}


// --- 
// !! 🎁 НОВАЯ ЛОГИКА БОНУСА (СВЯЗЬ С БЭКЕНДОМ) !!
// ---
bonusButton.addEventListener('click', () => {
    
    // Блокируем кнопку, чтобы не нажимал дважды
    bonusButton.innerText = "Загрузка...";
    bonusButton.disabled = true; 
    
    // 1. Отправляем "сигнал" нашему боту (на Бэкенд)
    // Мы отправляем простую строку "bonus_request"
    // Наш Python-бот будет ее "ловить"
    window.Telegram.WebApp.sendData("bonus_request");
    
    // 2. Сразу закрываем Mini App
    // Юзер "выпадает" обратно в чат с ботом,
    // где его уже будет ждать сообщение
    window.Telegram.WebApp.close();
});