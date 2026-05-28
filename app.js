document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentSlide = 1;
    const totalSlides = 6;
    let notesOpen = false;

    // Elements
    const appContainer = document.querySelector('.app-container');
    const slides = document.querySelectorAll('.slide');
    const noteItems = document.querySelectorAll('.note-item');
    const progressBar = document.getElementById('progressBar');
    const slideIndicator = document.getElementById('slideIndicator');
    
    // Buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const themeToggle = document.getElementById('themeToggle');
    const notesToggle = document.getElementById('notesToggle');
    const closeNotesBtn = document.getElementById('closeNotesBtn');

    // Chart Bars (Slide 4)
    const localBar = document.querySelector('.local-bar');
    const cloudBar = document.querySelector('.cloud-bar');

    // --- Slide Navigation Logic ---
    function updateSlide(index) {
        // Enforce boundaries
        if (index < 1) index = 1;
        if (index > totalSlides) index = totalSlides;

        currentSlide = index;

        // Update active slide class
        slides.forEach(slide => {
            slide.classList.remove('active');
            if (parseInt(slide.getAttribute('data-slide')) === currentSlide) {
                slide.classList.add('active');
            }
        });

        // Update speaker notes content
        noteItems.forEach(note => {
            note.classList.remove('active');
            if (note.id === `note-${currentSlide}`) {
                note.classList.add('active');
            }
        });

        // Update progress bar
        const progressPercentage = (currentSlide / totalSlides) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Update indicator text
        slideIndicator.textContent = `${currentSlide} / ${totalSlides}`;

        // Disable/enable buttons at boundaries
        prevBtn.style.opacity = currentSlide === 1 ? '0.4' : '1';
        prevBtn.style.pointerEvents = currentSlide === 1 ? 'none' : 'auto';
        nextBtn.style.opacity = currentSlide === totalSlides ? '0.4' : '1';
        nextBtn.style.pointerEvents = currentSlide === totalSlides ? 'none' : 'auto';

        // Custom slide animations
        triggerSlideAnimations(currentSlide);
    }

    // Interactive Trigger Animations
    function triggerSlideAnimations(slideNum) {
        // Reset Slide 4 chart animations if not on Slide 4
        if (slideNum === 4) {
            localBar.style.width = '0%';
            cloudBar.style.width = '0%';
            setTimeout(() => {
                localBar.style.width = '15%';
                cloudBar.style.width = '100%';
            }, 100);
        }

        // Reset and trigger timeline transition on Slide 3
        if (slideNum === 3) {
            const points = document.querySelectorAll('.timeline-point');
            points.forEach((point, i) => {
                point.style.opacity = '0';
                point.style.transform = 'translateY(15px)';
                point.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    point.style.opacity = '1';
                    point.style.transform = 'translateY(0)';
                }, (i + 1) * 300);
            });
        }
    }

    // --- Control Handlers ---
    function nextSlide() {
        if (currentSlide < totalSlides) {
            updateSlide(currentSlide + 1);
        }
    }

    function prevSlide() {
        if (currentSlide > 1) {
            updateSlide(currentSlide - 1);
        }
    }

    // --- Event Listeners ---
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        }
    });

    // Notes Toggle
    function toggleNotes() {
        notesOpen = !notesOpen;
        if (notesOpen) {
            appContainer.classList.add('notes-open');
        } else {
            appContainer.classList.remove('notes-open');
        }
    }

    notesToggle.addEventListener('click', toggleNotes);
    closeNotesBtn.addEventListener('click', toggleNotes);

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        const body = document.body;
        const themeIcon = document.getElementById('themeIcon');
        
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            // Change icon to Sun
            themeIcon.innerHTML = `<path fill="currentColor" d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>`;
            themeToggle.setAttribute('title', 'Alternar Tema Claro');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            // Change icon to Moon
            themeIcon.innerHTML = `<path fill="currentColor" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/>`;
            themeToggle.setAttribute('title', 'Alternar Tema Escuro');
        }
    });

    // Touch Swipe Navigation support (for mobile screens or touchscreen testing)
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        const threshold = 50; // swipe minimum distance in px
        if (touchEndX < touchStartX - threshold) {
            nextSlide(); // swipe left -> next slide
        }
        if (touchEndX > touchStartX + threshold) {
            prevSlide(); // swipe right -> prev slide
        }
    }

    // Initialize slide deck
    updateSlide(1);
});
