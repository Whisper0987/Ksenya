// === 1. ЖИВОЙ КОСМОС И ПОРТАЛЬНЫЕ ИСКРЫ (CANVAS) ===
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
let burstParticles = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Создаём звёзды и зеленые искры на фоне
for (let i = 0; i < 90; i++) {
    particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.5,
        speedY: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.75 ? '#97ce4c' : (Math.random() > 0.5 ? '#00d8f0' : '#ffffff'),
        alpha: Math.random() * 0.8 + 0.2
    });
}

// Взрыв частиц при нажатии кнопок
function spawnPortalBurst(x, y) {
    const colors = ['#ccff00', '#39ff14', '#97ce4c', '#00d8f0', '#ffea00'];
    for (let i = 0; i < 35; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        burstParticles.push({
            x: x || width / 2,
            y: y || height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 5 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1
        });
    }
}

function animateSpace() {
    ctx.clearRect(0, 0, width, height);

    // Фоновые звёзды
    particles.forEach(p => {
        p.y -= p.speedY;
        if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    // Частицы взрыва
    for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vy += 0.12; // лёгкая гравитация
        bp.life -= 0.025;

        if (bp.life <= 0) {
            burstParticles.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = bp.life;
        ctx.fillStyle = bp.color;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateSpace);
}
animateSpace();

// === 2. ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ СО ВСПЫШКОЙ ПОРТАЛА ===
const screens = document.querySelectorAll('.screen');
const flash = document.getElementById('portal-flash');

function showScreen(id, withFlash = true) {
    if (withFlash) {
        flash.classList.add('active');
        setTimeout(() => flash.classList.remove('active'), 250);
    }
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Экран 1 ---
document.getElementById('enter-portal').addEventListener('click', (e) => {
    spawnPortalBurst(e.clientX, e.clientY);
    showScreen('screen-quest');
});

// --- Экран 2: проверка пароля ---
const SECRET_PASSWORD = '01.01.2024'; // ЗАМЕНИ НА СВОЮ ДАТУ

const passwordInput = document.getElementById('password-input');
const errorMsg = document.getElementById('error-msg');

document.getElementById('check-password').addEventListener('click', (e) => {
    const input = passwordInput.value.trim();
    if (input === SECRET_PASSWORD) {
        spawnPortalBurst(width / 2, height / 2);
        showScreen('screen-congrats');
        initCongrats();
    } else {
        errorMsg.textContent = 'НЕВЕРНО, ДЖЕРРИ! ПОПРОБУЙ ЕЩЁ РАЗ!';
        passwordInput.classList.remove('shake');
        void passwordInput.offsetWidth; // перезапуск анимации тряски
        passwordInput.classList.add('shake');
    }
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('check-password').click();
    }
});

// === 3. КОМПЛИМЕНТЫ В СТИЛЕ РИКА И МОРТИ ===
const compliments = [
    'В бесконечном количестве вселенных есть только одна константа — ты невероятный человек.',
    'Я просканировал всю мультивселенную, и ни один Рик не смог бы изобрести кого-то круче тебя.',
    'Ты ценнее, чем сычуаньский соус из 1998 года. И ради тебя я готов пройти через 9 сезонов!',
    'Даже если бы я превратил себя в огурчик, я бы всё равно выбрал тусоваться с тобой.',
    'Моя портальная пушка всегда заряжена на 100%, когда речь заходит о встрече с тобой.',
    'Ты единственный человек, ради которого я готов терпеть даже семейные ужины у Смитов.',
    'С тобой любая дыра в пространстве-времени превращается в лучшую вечеринку во вселенной.',
    'Совет Риков официально признал тебя самым топовым существом в центральной конечной кривой.',
    'Ты круче, чем исправно работающий плюмбус в каждом доме!',
    'Чтобы сделать тебя счастливым человеком, не нужен даже Мистер Мисикс — ты и так излучаешь чистый позитив.',
    'Если бы наша дружба была кристаллом смерти, она бы гарантировала самую легендарную жизнь.',
    'Ты как межпространственное кабельное — с тобой никогда не бывает скучно!',
    'Я проверил все таймлайны: в каждом из них этот день — лучший, потому что ты существуешь.',
    'Твой уровень крутости зашкаливает сильнее, чем радиация в двигателе моего корабля.',
    'Даже Птичья Личность сказал бы, что ты — настоящий друг и легенда.',
    'В мире, полном скучных Джерри, оставайся таким же гениальным и неповторимым!',
    'С тобой можно смело отправляться в приключение на 20 минут (и зависнуть на три дня).',
    'Твоя харизма способна перезарядить микро-вселенную в аккумуляторе моей тачки.',
    'Вабба-лабба-даб-даб! На языке моего народа это значит: «С тобой хоть на край галактики!»',
    'Ты — главный артефакт этой вселенной, за которым охотятся все межгалактические федерации.'
];

let lastIndex = -1;

function initCongrats() {
    generateCompliment();
    generateCompatibility();
    generateGallery();
}

document.getElementById('new-compliment').addEventListener('click', (e) => {
    spawnPortalBurst(e.clientX, e.clientY);
    generateCompliment();
});

function generateCompliment() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * compliments.length);
    } while (randomIndex === lastIndex && compliments.length > 1);

    lastIndex = randomIndex;
    const box = document.getElementById('compliment-box');
    box.style.transform = 'scale(0.95)';
    setTimeout(() => {
        box.textContent = `«${compliments[randomIndex]}»`;
        box.style.transform = 'scale(1)';
    }, 100);
}

function generateCompatibility() {
    const percent = Math.floor(Math.random() * 12) + 89; // от 89 до 100%
    document.getElementById('compatibility').textContent =
        `СИНХРОНИЗАЦИЯ ВСЕЛЕННЫХ: ${percent}%`;
}

// === 4. ПРЕВЬЮ И БОЛЬШОЙ АЛЬБОМ ===
function generateGallery() {
    // 3 фотки для превью на экране поздравления
    const previewPhotos = [
        'photo1.jpg',
        'photo2.jpg',
        'photo3.jpg'
    ];

    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '<h3>КАРТЫ ПАМЯТИ (НАЖМИ, ЧТОБЫ ОТКРЫТЬ АРХИВ)</h3>';

    previewPhotos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Воспоминание';
        img.className = 'memory-photo';
        img.addEventListener('click', (e) => {
            spawnPortalBurst(e.clientX, e.clientY);
            openFullAlbum();
        });
        gallery.appendChild(img);
    });
}

function openFullAlbum() {
    // ВСЕ ФОТОГРАФИИ ДЛЯ БОЛЬШОГО АЛЬБОМА
    const allPhotos = [
        'photo1.jpg',
        'photo2.jpg',
        'photo3.jpg',
        'photo4.jpg',
        'photo5.jpg',
        'photo6.jpg',
        'photo7.jpg',
        'photo8.jpg'
    ];

    const fullGallery = document.getElementById('full-gallery');
    fullGallery.innerHTML = '';

    allPhotos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Архивный кадр';
        img.className = 'album-photo';
        fullGallery.appendChild(img);
    });

    showScreen('screen-album');
}

document.getElementById('back-to-congrats').addEventListener('click', (e) => {
    spawnPortalBurst(e.clientX, e.clientY);
    showScreen('screen-congrats');
});
