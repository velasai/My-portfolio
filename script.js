$(document).ready(function(){
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');
    const prefersFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    if (cursorDot && cursorGlow && prefersFinePointer.matches) {
        document.addEventListener('mousemove', function(e) {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
            cursorDot.style.opacity = '1';
            cursorGlow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', function() {
            cursorDot.style.opacity = '0';
            cursorGlow.style.opacity = '0';
        });

        document.addEventListener('mouseenter', function() {
            cursorDot.style.opacity = '1';
            cursorGlow.style.opacity = '1';
        });

        document.querySelectorAll('a, button, .menu-btn, input, textarea, .scroll-up-btn').forEach(function(el) {
            el.addEventListener('mouseenter', function() {
                cursorGlow.classList.add('active');
            });
            el.addEventListener('mouseleave', function() {
                cursorGlow.classList.remove('active');
            });
        });
    }

    $(window).scroll(function(){
        // sticky navbar on scroll script
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }
        
        // scroll-up button show/hide script
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }

        // smooth white background scroll effect
        const scrollAmount = Math.min(1, this.scrollY / 420);
        const blurAmount = scrollAmount * 14;
        const overlayOpacity = scrollAmount * 0.48;
        document.documentElement.style.setProperty('--scroll-blur', `${blurAmount}px`);
        document.documentElement.style.setProperty('--scroll-overlay', overlayOpacity.toFixed(2));

        if(this.scrollY > 40){
            $('body').addClass("scroll-blur");
        }else{
            $('body').removeClass("scroll-blur");
        }
    });

    // slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
        // removing smooth scroll on slide-up button click
        $('html').css("scrollBehavior", "auto");
    });

    const menuLinks = document.querySelectorAll('.navbar .menu li a');
    const sections = Array.from(document.querySelectorAll('section[id]'));

    function setActiveLink() {
        let currentId = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 140;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentId = section.getAttribute('id');
            }
        });

        menuLinks.forEach(function(link) {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }

    menuLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            menuLinks.forEach(function(item) {
                item.classList.remove('active');
            });
            this.classList.add('active');
            $('.navbar .menu').removeClass('active');
            const menuButton = document.querySelector('.navbar .menu-btn');
            if (menuButton) {
                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.setAttribute('aria-label', 'Open navigation menu');
            }
            $('html').css("scrollBehavior", "smooth");
        });
    });

    window.addEventListener('scroll', setActiveLink);
    setActiveLink();

    // toggle menu/navbar script
    $('.navbar .menu-btn').click(function(){
        const isOpen = $('.navbar .menu').toggleClass("active").hasClass("active");
        this.setAttribute('aria-expanded', String(isOpen));
        this.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        $('.navbar .menu-btn i').toggleClass("active", isOpen);
    });

    // typing text animation script
    var typed = new Typed(".typing", {
        strings: ["Data Analyst", "Developer", "Poster Creator", "Photographer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // owl carousel script
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });

    // Contact form submission
    const contactForm = document.querySelector('#contact-form');
    if(contactForm) {
        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const subjectInput = contactForm.querySelector('input[name="subject"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');
        const statusMessage = contactForm.querySelector('.form-status');
        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (nameInput && emailInput && subjectInput && messageInput) {
            function isValidEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(email);
            }

            function setInputError(input) {
                input.classList.add('is-invalid');
                input.setAttribute('aria-invalid', 'true');
            }

            function clearInputError(input) {
                input.classList.remove('is-invalid');
                input.removeAttribute('aria-invalid');
            }

            function showStatus(message, type) {
                if (!statusMessage) return;
                statusMessage.textContent = message;
                statusMessage.className = `form-status ${type}`;
            }

            function clearFormState() {
                [nameInput, emailInput, subjectInput, messageInput].forEach(clearInputError);
                if (statusMessage) {
                    statusMessage.textContent = '';
                    statusMessage.className = 'form-status';
                }
            }

            function clearStatusMessage() {
                if (statusMessage) {
                    statusMessage.textContent = '';
                    statusMessage.className = 'form-status';
                }
            }

            [nameInput, emailInput, subjectInput, messageInput].forEach(function(input) {
                input.addEventListener('input', function() {
                    clearInputError(input);
                    clearStatusMessage();
                });
            });

            emailInput.addEventListener('blur', function() {
                if (this.value && !isValidEmail(this.value)) {
                    setInputError(this);
                    showStatus('Please enter a valid email address.', 'error');
                } else if (this.value) {
                    clearInputError(this);
                }
            });

            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();

                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const subject = subjectInput.value.trim();
                const message = messageInput.value.trim();

                clearFormState();

                if (!name) {
                    setInputError(nameInput);
                    showStatus('Please enter your name.', 'error');
                    nameInput.focus();
                    return;
                }
                if (!email) {
                    setInputError(emailInput);
                    showStatus('Please enter your email address.', 'error');
                    emailInput.focus();
                    return;
                }
                if (!isValidEmail(email)) {
                    setInputError(emailInput);
                    showStatus('Please enter a valid email address.', 'error');
                    emailInput.focus();
                    return;
                }
                if (!subject) {
                    setInputError(subjectInput);
                    showStatus('Please enter a subject.', 'error');
                    subjectInput.focus();
                    return;
                }
                if (!message) {
                    setInputError(messageInput);
                    showStatus('Please enter your message.', 'error');
                    messageInput.focus();
                    return;
                }

                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = 'Sending...';
                }

                showStatus('Sending your message...', 'loading');

                const formData = new FormData(contactForm);

                fetch(contactForm.action, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json'
                    },
                    body: formData
                })
                .then(function(response) {
                    if (response.ok) {
                        showStatus('Thanks! Your message has been sent successfully.', 'success');
                        contactForm.reset();
                        [nameInput, emailInput, subjectInput, messageInput].forEach(clearInputError);
                        return;
                    }

                    return response.json().then(function(data) {
                        throw new Error(data && data.errors && data.errors[0] && data.errors[0].message ? data.errors[0].message : 'Unable to send your message right now.');
                    });
                })
                .catch(function(error) {
                    showStatus(error.message || 'Unable to send your message right now. Please try again later.', 'error');
                })
                .finally(function() {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = 'Send message';
                    }
                });
            });
        }
    }
});