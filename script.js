// 1. Sticky Header Effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#1a100a'; // Darker brown when scrolling
        nav.style.padding = '10px 10%';   // Slightly smaller
    } else {
        nav.style.background = '#2c1b12'; // Original color
        nav.style.padding = '20px 10%';
    }
});

// 2. Dynamic Greeting
// This changes the hero text based on your local time
const heroText = document.querySelector('.hero-content h1');
const hour = new Date().getHours();

if (hour < 12) {
    heroText.textContent = "Start Your Morning Right.";
} else if (hour < 18) {
    heroText.textContent = "The Perfect Afternoon Pick-Me-Up.";
} else {
    heroText.textContent = "Unwind with a Decaf Tonight.";
}

// 3. Simple Click Alert for Menu Items
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const coffeeName = item.querySelector('h3').innerText;
        alert(`Great choice! Our ${coffeeName} is a customer favorite.`);
    });
});