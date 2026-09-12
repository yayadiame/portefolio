 //JS DYNAMIQUE DANS LA MÊME PAGE
        document.addEventListener('DOMContentLoaded', () => {

            /* 1. MENU BURGER MOBILE */
            const mobileMenu = document.getElementById('mobile-menu');
            const navUl = document.querySelector('nav ul');
            const menuIcon = mobileMenu ? mobileMenu.querySelector('i') : null;

            if (mobileMenu && navUl) {
                mobileMenu.addEventListener('click', () => {
                    navUl.classList.toggle('active');
                    if (menuIcon) {
                        menuIcon.classList.toggle('fa-bars');
                        menuIcon.classList.toggle('fa-xmark');
                    }
                });

                document.querySelectorAll('nav ul li a').forEach(link => {
                    link.addEventListener('click', () => {
                        navUl.classList.remove('active');
                        if (menuIcon) {
                            menuIcon.classList.add('fa-bars');
                            menuIcon.classList.remove('fa-xmark');
                        }
                    });
                });
            }

            /* 2. EFFET DE SAISIE AUTOMATIQUE (TYPING EFFECT) */
            const targetElement = document.querySelector('.left-container h4');
            if (targetElement) {
                const words = ['Développeur Web', 'Développeur Mobile', 'Passionné de Tech'];
                let wordIndex = 0;
                let charIndex = 0;
                let isDeleting = false;

                function typeEffect() {
                    const currentWord = words[wordIndex];
        
                    if (isDeleting) {
                        charIndex--;
                    } else {
                        charIndex++;
                    } 

                    targetElement.textContent = currentWord.substring(0, charIndex);

                    let typeSpeed = isDeleting ? 50 : 100;

                    if (!isDeleting && charIndex === currentWord.length) {
                        typeSpeed = 2000;
                        isDeleting = true;
                    } else if (isDeleting && charIndex === 0) {
                        isDeleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                        typeSpeed = 500;
                    }

                    setTimeout(typeEffect, typeSpeed);
                }

                typeEffect();
            }

            /* 3. ANIMATION AU DÉFILEMENT (SCROLL REVEAL) */
            const revealElements = document.querySelectorAll('.service-card, .skill-card, .about-parent, .card-parent');

            revealElements.forEach(el => el.classList.add('reveal'));

            function checkReveal() {
                const windowHeight = window.innerHeight;
                const revealPoint = 100;

                revealElements.forEach(el => {
                    const revealTop = el.getBoundingClientRect().top;
                    if (revealTop < windowHeight - revealPoint) {
                        el.classList.add('active');
                    }
                });
            }

            window.addEventListener('scroll', checkReveal);
            checkReveal();

            /* 4. FORMULAIRE DE CONTACT DYNAMIQUE */
            const form = document.querySelector('.card-right form');

            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();

                    const submitBtn = form.querySelector('button[type="submit"]');
                    const originalText = submitBtn.textContent;

                    submitBtn.textContent = 'Envoi en cours...';
                    submitBtn.style.opacity = '0.7';

                    setTimeout(() => {
                        alert('Merci ! Votre message a été envoyé avec succès.');
                        form.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.style.opacity = '1';
                    }, 1200);
                });
            }

        });