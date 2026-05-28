document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.update-tab');
    const panels = document.querySelectorAll('.updates-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.target;

            tabs.forEach(btn => btn.classList.remove('active'));
            tab.classList.add('active');

            panels.forEach(panel => {
                if (panel.id === target) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });

    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Thanks for subscribing! You will receive update alerts in your inbox.');
            subscribeForm.reset();
        });
    }

    document.querySelectorAll('a.read-link, .article-card a[href="#"]').forEach(link => {
        link.href = 'update.html';
    });

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});
