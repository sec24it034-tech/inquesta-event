// Inquesta Event Management Website - Main JavaScript

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initNavigation();
});

// Create star animation background
function createStars() {
    const container = document.getElementById('starsContainer');
    if (!container) return;

    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        // Random animation duration
        const duration = 2 + Math.random() * 4;
        star.style.setProperty('--duration', duration + 's');

        // Random delay
        star.style.animationDelay = Math.random() * duration + 's';

        // Random size
        const size = 1 + Math.random() * 3;
        star.style.width = size + 'px';
        star.style.height = size + 'px';

        container.appendChild(star);
    }
}

// Initialize navigation
function initNavigation() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navigate to day page
function navigateToDay(day) {
    window.location.href = `/day.html?day=${day}`;
}

// Navigate to event page
function navigateToEvent(eventId) {
    window.location.href = `/event.html?id=${eventId}`;
}

// API Functions
async function fetchEvents() {
    try {
        const response = await fetch('/api/events');
        return await response.json();
    } catch (error) {
        console.error('Error fetching events:', error);
        return [];
    }
}

async function fetchEventsByDay(day) {
    try {
        const response = await fetch(`/api/events/day/${day}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching events for day:', error);
        return [];
    }
}

async function fetchEventById(id) {
    try {
        const response = await fetch(`/api/events/${id}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching event:', error);
        return null;
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add scroll effect to navigation
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
            nav.style.boxShadow = '0 2px 20px rgba(230, 57, 70, 0.3)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.9)';
            nav.style.boxShadow = 'none';
        }
    }
});

// Export functions for use in other scripts
window.navigateToDay = navigateToDay;
window.navigateToEvent = navigateToEvent;
window.fetchEvents = fetchEvents;
window.fetchEventsByDay = fetchEventsByDay;
window.fetchEventById = fetchEventById;
