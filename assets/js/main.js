/**
 * News Narayanganj — Main Script
 * Handles interactivity like Scroll to Top and dynamic date display.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll to Top
    const scrollBtn = document.getElementById("scrollTop");
    
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 150) {
                scrollBtn.classList.add('is-visible');
            } else {
                scrollBtn.classList.remove('is-visible');
            }
        });

        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 2. Dynamic Date (Optional: if you want it to show real today's date)
    const dateSpan = document.getElementById('todayDate');
    if (dateSpan) {
        // You can add logic here to show actual Bengali date if needed
    }
});
