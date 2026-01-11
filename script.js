// Premium Entrance Animations

document.addEventListener('DOMContentLoaded', () => {
    // Select elements to animate
    const bgName = document.querySelector('.bg-name');
    const cards = document.querySelectorAll('.card');
    const image = document.querySelector('.main-photo');
    const footer = document.querySelector('.footer-contact');

    // Initial states
    const elements = [image, ...cards, footer]; // Exclude bgName from generic loop to handle separately

    // Handle generic elements
    elements.forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        }
    });

    // Handle BG Name explicitly
    if (bgName) {
        bgName.style.opacity = '0';
        bgName.style.transform = 'translateX(-50%) translateY(30px)';
        bgName.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    }

    // Sequence
    setTimeout(() => {
        if (bgName) {
            bgName.style.opacity = '1';
            bgName.style.transform = 'translateX(-50%) translateY(0)';
        }
    }, 200);

    setTimeout(() => {
        if (image) {
            image.style.opacity = '1';
            image.style.transform = 'translateY(0)';
        }
    }, 600);

    // Stagger cards
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 800 + (index * 200));
    });

    setTimeout(() => {
        if (footer) {
            footer.style.opacity = '1';
            footer.style.transform = 'translateY(0)';
        }
    }, 1800);

    // Add mouse movement parallax effect to the Background Name
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        if (bgName) {
            // Keep the TranslateX -50% for centering, add the parallax offset
            bgName.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y}px)`;
        }
    });
});
