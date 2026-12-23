
var html = document.documentElement;
var themeButton = document.getElementById('theme-toggle-button');

themeButton.addEventListener('click', function () {
    html.classList.toggle('dark');

});


var navLinks = document.querySelectorAll('.nav-links a');
var header = document.getElementById('header');
var scrollButton = document.getElementById('scroll-to-top');
function handleScroll() {
    var activeIndex = 0;
    for (var i = 0; i < navLinks.length; i++) {
        var section = document.querySelector(navLinks[i].getAttribute('href'));
        if (section.offsetTop <= window.scrollY + header.offsetHeight + 30) {
            activeIndex = i;
        }
    }
    if (window.scrollY + window.innerHeight >= html.scrollHeight - 5) {
        activeIndex = navLinks.length - 1;
    }
    for (var i = 0; i < navLinks.length; i++) {
        if (i === activeIndex) {
            navLinks[i].classList.add('active');
        } else {
            navLinks[i].classList.remove('active');
        }


    }
    if (window.scrollY < 300) {
        scrollButton.classList.add('opacity-0');
    } else {
        scrollButton.classList.remove('opacity-0');
    }
    if (window.scrollY < 300) {
        scrollButton.classList.add('invisible');
    } else {
        scrollButton.classList.remove('invisible');
    }
}
window.addEventListener('scroll', handleScroll);
window.addEventListener('resize', handleScroll);
handleScroll();
scrollButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

var filters = document.querySelectorAll('.portfolio-filter');
var projects = document.querySelectorAll('.portfolio-item');
var activeClasses = ['active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'hover:shadow-lg', 'hover:shadow-primary/50'];
var inactiveClasses = ['bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-700', 'border', 'border-slate-300', 'dark:border-slate-700'];
for (var i = 0; i < filters.length; i++) {
    filters[i].addEventListener('click', function () {
        var category = this.getAttribute('data-filter');
        for (var j = 0; j < filters.length; j++) {
            var selected = filters[j] === this;
            for (var k = 0; k < activeClasses.length; k++) if (selected) { filters[j].classList.add(activeClasses[k]); } else { filters[j].classList.remove(activeClasses[k]); }
            for (var k = 0; k < inactiveClasses.length; k++) if (!selected) { filters[j].classList.add(inactiveClasses[k]); } else { filters[j].classList.remove(inactiveClasses[k]); }

        }
        for (var j = 0; j < projects.length; j++) {
            if (category !== 'all' && projects[j].getAttribute('data-category') !== category) {
                projects[j].classList.add('hidden');
            } else {
                projects[j].classList.remove('hidden');
            }
        }
        handleScroll();
    });
}


var carousel = document.getElementById('testimonials-carousel');
var cards = carousel.querySelectorAll('.testimonial-card');
var indicators = document.querySelectorAll('.carousel-indicator');
var currentSlide = 0;
function maxSlide() {
    var visible = Math.max(1, Math.round(carousel.clientWidth / cards[0].offsetWidth));
    return Math.max(0, cards.length - visible);
}
function showSlide(index) {
    var last = maxSlide();
    if (index > last) index = 0;
    if (index < 0) index = last;
    currentSlide = index;
    carousel.style.transform = `translateX(${currentSlide * cards[0].offsetWidth}px)`;
    var dots = document.querySelectorAll('.carousel-indicator');
    for (var i = 0; i < dots.length; i++) {
        if (i <= last) {
            dots[i].style.display = '';
        } else {
            dots[i].style.display = 'none';
        }
        if (i === currentSlide) {
            dots[i].style.backgroundColor = 'var(--color-accent)';
        } else {
            dots[i].style.backgroundColor = '';
        }
        if (i === currentSlide) {
            dots[i].classList.add('bg-accent');
        } else {
            dots[i].classList.remove('bg-accent');
        }

    }
}
var dotsContainer = indicators[0].parentElement;
var dotsCartona = '';
for (var i = 0; i < cards.length; i++) {
    dotsCartona += `<button class="carousel-indicator w-3 h-3 rounded-full bg-slate-400 cursor-pointer" data-index="${i}"></button>`;
}
dotsContainer.innerHTML = dotsCartona;
indicators = document.querySelectorAll('.carousel-indicator');
for (var i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener('click', function () {
        showSlide(Number(this.getAttribute('data-index')));
    });
}
document.getElementById('next-testimonial').addEventListener('click', function () { showSlide(currentSlide + 1); });
document.getElementById('prev-testimonial').addEventListener('click', function () { showSlide(currentSlide - 1); });
window.addEventListener('resize', function () { showSlide(Math.min(currentSlide, maxSlide())); });
showSlide(0);

var settingsButton = document.getElementById('settings-toggle');
var sidebar = document.getElementById('settings-sidebar');
var closeSettings = document.getElementById('close-settings');
function toggleSettings(open) {
    if (!open) {
        sidebar.classList.add('translate-x-full');
    } else {
        sidebar.classList.remove('translate-x-full');
    }

    if (open) {

        settingsButton.style.right = `${sidebar.offsetWidth}px`;

    } else {

        settingsButton.style.right = '0';

    }
}
settingsButton.addEventListener('click', function () { toggleSettings(sidebar.classList.contains('translate-x-full')); });
closeSettings.addEventListener('click', function () { toggleSettings(false); });

toggleSettings(false);

var fontOptions = document.querySelectorAll('.font-option');
function changeFont(font) {
    document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
    document.body.classList.add(`font-${font}`);
    for (var i = 0; i < fontOptions.length; i++) {
        var selected = fontOptions[i].getAttribute('data-font') === font;
        if (selected) {
            fontOptions[i].classList.add('active');
        } else {
            fontOptions[i].classList.remove('active');
        }

        if (selected) {

            fontOptions[i].style.borderColor = 'var(--color-primary)';

        } else {

            fontOptions[i].style.borderColor = '';

        }
    }
}
for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].addEventListener('click', function () { changeFont(this.getAttribute('data-font')); });
}
changeFont('tajawal');

var colors = [
    ['#6366f1', '#8b5cf6', '#ec4899'],
    ['#2563eb', '#06b6d4', '#38bdf8'],
    ['#059669', '#14b8a6', '#84cc16'],
    ['#ea580c', '#f59e0b', '#ef4444'],
    ['#db2777', '#a855f7', '#f472b6'],
    ['#dc2626', '#f97316', '#fb7185'],
    ['#0891b2', '#0d9488', '#22d3ee'],
    ['#7c3aed', '#a855f7', '#c084fc']
];
var colorGrid = document.getElementById('theme-colors-grid');
var colorCartona = '';
for (var i = 0; i < colors.length; i++) {
    colorCartona += `<button type="button" class="color-option w-full h-12 rounded-xl cursor-pointer transition-all hover:scale-105" data-index="${i}" style="background:linear-gradient(135deg,${colors[i][0]},${colors[i][1]})"></button>`;
}
colorGrid.innerHTML = colorCartona;
var colorOptions = colorGrid.querySelectorAll('.color-option');
function changeColor(index) {
    html.style.setProperty('--color-primary', colors[index][0]);
    html.style.setProperty('--color-secondary', colors[index][1]);
    html.style.setProperty('--color-accent', colors[index][2]);
    for (var i = 0; i < colorOptions.length; i++) {
        if (i === index) {
            colorOptions[i].classList.add('ring-2');
        } else {
            colorOptions[i].classList.remove('ring-2');
        }
        if (i === index) {
            colorOptions[i].classList.add('ring-primary');
        } else {
            colorOptions[i].classList.remove('ring-primary');
        }
        if (i === index) {
            colorOptions[i].classList.add('ring-offset-2');
        } else {
            colorOptions[i].classList.remove('ring-offset-2');
        }

    }
}
for (var i = 0; i < colorOptions.length; i++) {
    colorOptions[i].addEventListener('click', function () { changeColor(Number(this.getAttribute('data-index'))); });
}
changeColor(0);
document.getElementById('reset-settings').addEventListener('click', function () {
    changeFont('tajawal');
    changeColor(0);
});