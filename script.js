// Loader dismissal
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Search Functionality
const searchInput = document.getElementById('site-search');
const resultsDropdown = document.getElementById('search-results');
const searchableElements = document.querySelectorAll('.searchable');

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    resultsDropdown.innerHTML = '';
    
    if (query.length < 2) {
        resultsDropdown.style.display = 'none';
        return;
    }

    const matches = [];
    searchableElements.forEach(el => {
        const searchData = el.getAttribute('data-search').toLowerCase();
        const title = el.querySelector('h3, h4').innerText;
        
        if (searchData.includes(query) || title.toLowerCase().includes(query)) {
            matches.push({
                title: title,
                type: el.closest('section').id,
                element: el
            });
        }
    });

    if (matches.length > 0) {
        matches.forEach(match => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <strong>${match.title}</strong>
                <span>Раздел: ${getSectionName(match.type)}</span>
            `;
            item.addEventListener('click', () => {
                scrollToElement(match.element);
                resultsDropdown.style.display = 'none';
                searchInput.value = '';
            });
            resultsDropdown.appendChild(item);
        });
        resultsDropdown.style.display = 'block';
    } else {
        resultsDropdown.style.display = 'none';
    }
});

// Close search dropdown on click outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        resultsDropdown.style.display = 'none';
    }
});

function getSectionName(id) {
    const names = {
        'projects': 'Проекты',
        'certs': 'Сертификаты',
        'experience': 'Опыт работы'
    };
    return names[id] || id;
}

function scrollToElement(el) {
    const headerOffset = 100;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
    
    // Highlight effect
    el.style.boxShadow = '0 0 20px #38bdf8';
    setTimeout(() => {
        el.style.boxShadow = '';
    }, 2000);
}

// Reveal elements on scroll
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', reveal);
reveal(); // Initial check

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Glitch effect randomization
const glitchTitle = document.querySelector('.glitch');
if (glitchTitle) {
    setInterval(() => {
        glitchTitle.style.animation = 'glitch 0.2s infinite';
        setTimeout(() => {
            glitchTitle.style.animation = 'none';
        }, 200);
    }, 3000);
}