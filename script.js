document.querySelectorAll('.faq-item').forEach(item => {
    const button = item.querySelector('.faq-question');
    const icon = item.querySelector('.icon');

    button.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        item.classList.toggle('active');

        if (!isActive) {
            icon.src = 'icon-minus.svg';
        } else {
            icon.src = 'icon-plus.svg';
        }
    });
});