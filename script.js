import fairyTales from "./fairyTales.js";

let currentAge = localStorage.getItem('ageGroup') || '3-7';
let isDark = localStorage.getItem('theme') === 'dark';

function renderTheme() {
    const html = document.documentElement;
    if (isDark) {
        html.classList.add('dark');
        document.body.classList.add('bg-gray-900');
        document.body.classList.remove('bg-[#fdfbf7]');
    } else {
        html.classList.remove('dark');
        document.body.classList.remove('bg-gray-900');
        document.body.classList.add('bg-[#fdfbf7]');
    }
}

function updateAgeButtons() {
    const buttons = document.querySelectorAll('.age-btn');
    buttons.forEach(btn => {
        const btnAge = btn.getAttribute('data-age');
        btn.className = "age-btn px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer";
        
        btn.classList.add('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400');

        if (btnAge === currentAge) {
            btn.classList.remove('text-gray-500', 'hover:text-gray-700', 'dark:text-gray-400');
            btn.classList.add('bg-white', 'dark:bg-gray-600', 'shadow-md', 'text-orange-600', 'dark:text-orange-300');
        }
    });
}

function getDailyStory(age) {
    const filtered = fairyTales.filter(s => s.age === age);
    if (filtered.length === 0) return { title: "Сказок пока нет", content: "Попробуйте другую категорию" };

    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today - startOfYear;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    const index = dayOfYear % filtered.length;
    return filtered[index];
}

function renderStory() {
    const story = getDailyStory(currentAge);
    document.getElementById('story-title').innerText = story.title;
    document.getElementById('story-content').innerText = story.content;
    
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').innerText = new Date().toLocaleDateString('ru-RU', dateOptions);
}

function setAgeGroup(age) {
    currentAge = age;
    localStorage.setItem('ageGroup', age);
    updateAgeButtons();
    renderStory();
}

document.querySelectorAll('.age-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const age = e.target.getAttribute('data-age'); 
        setAgeGroup(age);
    });
});

document.getElementById('theme-toggle').addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    renderTheme();
});

renderTheme();
updateAgeButtons();
renderStory();