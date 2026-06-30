document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // Splash Screen Transition Logic
    // ==========================================================================
    document.body.classList.add('splash-active');
    let splashDismissed = false;

    function dismissSplash() {
        if (splashDismissed) return;
        splashDismissed = true;
        
        const splash = document.getElementById('splash-screen');
        if (splash) {
            splash.classList.add('slide-up');
            setTimeout(() => {
                document.body.classList.remove('splash-active');
                splash.style.display = 'none';
            }, 1200); // matches CSS animation transition time
        }
    }

    const exploreBtn = document.getElementById('splash-explore');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', dismissSplash);
    }

    // Scroll Down / Wheel Event to dismiss
    window.addEventListener('wheel', (e) => {
        if (e.deltaY > 0) {
            dismissSplash();
        }
    }, { passive: true });

    // Keyboard Space / ArrowDown / PageDown / Enter to dismiss
    window.addEventListener('keydown', (e) => {
        if (['ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) {
            // Check if user is typing in form inputs before dismissing
            const activeEl = document.activeElement;
            if (activeEl && ['input', 'textarea'].includes(activeEl.tagName.toLowerCase())) {
                return;
            }
            e.preventDefault();
            dismissSplash();
        }
    });

    // Touch Swipe Up Event to dismiss
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        // Swipe Up (start y is larger than end y)
        if (touchStartY - touchEndY > 60) {
            dismissSplash();
        }
    }, { passive: true });

    // ==========================================================================
    // Header Scroll State
    // ==========================================================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================================================
    // Typing Animation (Hero Section)
    // ==========================================================================
    const typingText = document.getElementById('typing-text');
    const roles = ["Full Stack Developer", "Python Developer", "Problem Solver","Frontend Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Speed up deleting
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150; // Typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    if (typingText) {
        type();
    }

    // ==========================================================================
    // Projects Grid Filtering
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.style.display = 'flex';
                    // Animation delay for layout grid
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // match CSS transitions
                }
            });
        });
    });

    // ==========================================================================
    // Active Nav Link Tracker (Intersection Observer)
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navObserverOptions = {
        root: null,
        threshold: 0.3,
        rootMargin: "-100px 0px -50% 0px"
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    // ==========================================================================
    // Scroll Entrance Animations (Intersection Observer)
    // ==========================================================================
    // Define an observer that looks for element reveals
    const animationObserverOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                fadeObserver.unobserve(entry.target); // Trigger once
            }
        });
    }, animationObserverOptions);

    // Setup reveal items
    const elementsToAnimate = [
        document.querySelector('#about'),
        document.querySelector('#academic'),
        ...document.querySelectorAll('.section-header:not(#about .section-header):not(#academic .section-header)'),
        ...document.querySelectorAll('.skills-category-card'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.timeline-item:not(#academic .timeline-item)'),
        ...document.querySelectorAll('.contact-info'),
        ...document.querySelectorAll('.contact-form-wrapper')
    ];

    elementsToAnimate.forEach(el => {
        if (el) {
            el.classList.add('reveal-element');
            fadeObserver.observe(el);
        }
    });

    // ==========================================================================
    // Contact Form Validation and Submission
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            const inputs = contactForm.querySelectorAll('.form-input');
            
            inputs.forEach(input => {
                const formGroup = input.parentElement;
                
                // Reset errors
                formGroup.classList.remove('error');
                
                // Check validation
                if (input.hasAttribute('required') && !input.value.trim()) {
                    formGroup.classList.add('error');
                    isFormValid = false;
                }
                
                if (input.type === 'email' && input.value.trim()) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(input.value.trim())) {
                        formGroup.classList.add('error');
                        isFormValid = false;
                    }
                }
            });
            
            if (isFormValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';
                
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    _subject: `Portfolio Contact: ${document.getElementById('subject').value}`,
                    message: document.getElementById('message').value
                };

                fetch("https://formsubmit.co/ajax/dbsharma2003@gmail.com", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    }
                    throw new Error('Network response was not ok.');
                })
                .then(data => {
                    contactForm.style.display = 'none';
                    formSuccessMessage.style.display = 'flex';
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                })
                .catch(error => {
                    console.error('Error submitting form:', error);
                    alert('Could not send the message. Please contact directly at dbsharma2003@gmail.com.');
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                });
            }
        });

        // Real-time error removal
        const inputs = contactForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const formGroup = input.parentElement;
                if (formGroup.classList.contains('error')) {
                    formGroup.classList.remove('error');
                }
            });
        });
    }

    // ==========================================================================
    // Background Music Player Logic (Minimal Player)
    // ==========================================================================
    const playerWidget = document.getElementById('music-player-widget');
    const playPauseBtn = document.getElementById('btn-play-pause');
    const muteBtn = document.getElementById('btn-mute');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeProgress = document.getElementById('volume-progress');
    const tooltip = document.getElementById('autoplay-tooltip');
    const tooltipClose = document.getElementById('tooltip-close');

    let userPaused = localStorage.getItem('music-user-paused') === 'true';
    let savedVolume = localStorage.getItem('music-volume') !== null ? parseInt(localStorage.getItem('music-volume')) : 80;
    let isPlaying = false;
    let isMuted = localStorage.getItem('music-muted') === 'true';
    let previousVolume = savedVolume;

    // Set initial volume UI
    if (volumeSlider && volumeProgress) {
        volumeSlider.value = isMuted ? 0 : savedVolume;
        volumeProgress.style.width = (isMuted ? 0 : savedVolume) + '%';
    }

    // Play/Pause button event
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (!ytPlayerReady) return;
            if (isPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }
        });
    }

    // Mute/Unmute button event
    if (muteBtn) {
        muteBtn.addEventListener('click', () => {
            if (!ytPlayerReady) return;
            if (isMuted) {
                unmuteMusic();
            } else {
                muteMusic();
            }
        });
    }

    // Volume slider events
    if (volumeSlider && volumeProgress) {
        const updateVolume = (val) => {
            if (!ytPlayerReady) return;
            ytPlayer.setVolume(val);
            volumeProgress.style.width = val + '%';
            localStorage.setItem('music-volume', val);
            
            if (val > 0) {
                isMuted = false;
                localStorage.setItem('music-muted', 'false');
                ytPlayer.unMute();
                updateMuteIcon();
            } else {
                isMuted = true;
                localStorage.setItem('music-muted', 'true');
                ytPlayer.mute();
                updateMuteIcon();
            }
        };

        volumeSlider.addEventListener('input', (e) => {
            updateVolume(parseInt(e.target.value));
        });
    }

    // Tooltip close
    if (tooltipClose) {
        tooltipClose.addEventListener('click', (e) => {
            e.stopPropagation();
            tooltip.classList.remove('show');
        });
    }

    // Helper functions
    function playMusic() {
        if (!ytPlayerReady) return;
        ytPlayer.playVideo();
        userPaused = false;
        localStorage.setItem('music-user-paused', 'false');
        tooltip.classList.remove('show');
    }

    function pauseMusic() {
        if (!ytPlayerReady) return;
        ytPlayer.pauseVideo();
        userPaused = true;
        localStorage.setItem('music-user-paused', 'true');
    }

    function muteMusic() {
        if (!ytPlayerReady) return;
        previousVolume = volumeSlider.value > 0 ? volumeSlider.value : 80;
        ytPlayer.mute();
        isMuted = true;
        localStorage.setItem('music-muted', 'true');
        volumeProgress.style.width = '0%';
        volumeSlider.value = 0;
        updateMuteIcon();
    }

    function unmuteMusic() {
        if (!ytPlayerReady) return;
        ytPlayer.unMute();
        isMuted = false;
        localStorage.setItem('music-muted', 'false');
        let vol = previousVolume > 10 ? previousVolume : 80;
        ytPlayer.setVolume(vol);
        volumeProgress.style.width = vol + '%';
        volumeSlider.value = vol;
        updateMuteIcon();
    }

    function updateMuteIcon() {
        if (muteBtn) {
            const icon = muteBtn.querySelector('i');
            if (isMuted) {
                icon.className = 'fa-solid fa-volume-xmark';
                muteBtn.title = 'Unmute';
            } else {
                icon.className = 'fa-solid fa-volume-high';
                muteBtn.title = 'Mute';
            }
        }
    }

    // Check interaction to autoplay
    let hasInteracted = false;
    const triggerAutoplayOnInteraction = () => {
        if (hasInteracted || !ytPlayerReady || userPaused) return;
        
        hasInteracted = true;
        // Attempt play
        ytPlayer.playVideo();
        
        // Remove listeners
        document.removeEventListener('click', triggerAutoplayOnInteraction);
        document.removeEventListener('scroll', triggerAutoplayOnInteraction);
    };

    document.addEventListener('click', triggerAutoplayOnInteraction);
    document.addEventListener('scroll', triggerAutoplayOnInteraction);

    // Expose ready callbacks to window scope so YouTube API can call them
    window.onPlayerReadyCallback = function() {
        ytPlayerReady = true;
        
        // Load initial settings
        ytPlayer.setVolume(savedVolume);
        
        if (isMuted) {
            muteMusic();
        } else {
            unmuteMusic();
        }

        // Try playing immediately
        if (!userPaused) {
            ytPlayer.playVideo();
            
            // Show tooltip after 2.5s if it's not playing and the user hasn't explicitly paused
            setTimeout(() => {
                if (!isPlaying && !userPaused) {
                    tooltip.classList.add('show');
                    // Automatically hide tooltip after 10s
                    setTimeout(() => {
                        tooltip.classList.remove('show');
                    }, 10000);
                }
            }, 2500);
        }
    };

    window.onPlayerStateChangeCallback = function(event) {
        const widget = document.getElementById('music-player-widget');
        const playIcon = playPauseBtn.querySelector('i');
        
        if (event.data === YT.PlayerState.PLAYING) {
            isPlaying = true;
            widget.classList.add('playing');
            playIcon.className = 'fa-solid fa-pause';
            playPauseBtn.title = 'Pause';
            tooltip.classList.remove('show'); // Hide prompt if music plays
        } else {
            isPlaying = false;
            widget.classList.remove('playing');
            playIcon.className = 'fa-solid fa-play';
            playPauseBtn.title = 'Play';
        }
    };

    // ==========================================================================
    // Interactive Avatar & Scroll Hint Logic
    // ==========================================================================
    const avatarBubble = document.getElementById('avatar-bubble');
    const bubbleText = document.getElementById('bubble-text');
    const scrollHint = document.getElementById('avatar-scroll-hint');
    
    if (avatarBubble && bubbleText) {
        const bubbleMessages = [
            "Hi! I'm Deepanshu Sharma 🎓",
            "I'm an Aspiring Software Engineer 💻",
            "Explore my journey below! 👇",
            "Let's build something great! 🚀"
        ];
        let messageIndex = 0;
        
        setInterval(() => {
            // Fade out
            avatarBubble.style.opacity = '0';
            avatarBubble.style.transform = 'translateX(-50%) scale(0.9)';
            
            setTimeout(() => {
                messageIndex = (messageIndex + 1) % bubbleMessages.length;
                bubbleText.innerHTML = bubbleMessages[messageIndex];
                
                // Fade in
                avatarBubble.style.opacity = '1';
                avatarBubble.style.transform = 'translateX(-50%) scale(1)';
            }, 400); // matches transition time
        }, 5000); // switch every 5 seconds
    }
    
    if (scrollHint) {
        scrollHint.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Parallax interactive tilt effect on hover/mousemove
    const heroVisual = document.querySelector('.hero-visual');
    const avatarContainer = document.querySelector('.avatar-container');
    
    if (heroVisual && avatarContainer) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            
            // Mouse position relative to center of visual area
            const mouseX = e.clientX - rect.left - rect.width / 2;
            const mouseY = e.clientY - rect.top - rect.height / 2;
            
            // Calculate parallax translation values (max 20px)
            const moveX = (mouseX / rect.width) * 40;
            const moveY = (mouseY / rect.height) * 40;
            
            const avatarImg = avatarContainer.querySelector('.avatar-img');
            const blobBg = avatarContainer.querySelector('.blob-bg');
            
            if (avatarImg && blobBg) {
                // Image follows cursor slightly
                avatarImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.03)`;
                // Background morphing blob moves in opposite direction to create depth
                blobBg.style.transform = `translate(${moveX * -0.6}px, ${moveY * -0.6}px)`;
            }
        });
        
        heroVisual.addEventListener('mouseleave', () => {
            const avatarImg = avatarContainer.querySelector('.avatar-img');
            const blobBg = avatarContainer.querySelector('.blob-bg');
            
            if (avatarImg && blobBg) {
                // Smoothly reset transformations
                avatarImg.style.transform = '';
                blobBg.style.transform = '';
            }
        });
    }
});

// ==========================================================================
// YouTube Player API Loader & Global Callbacks (Root Scope)
// ==========================================================================
let ytPlayer;
let ytPlayerReady = false;

// Inject YouTube Iframe Player API script dynamically
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// Global callback invoked when the YouTube Iframe API is loaded and ready
// Binds to the existing iframe in HTML
function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('yt-audio-player', {
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    ytPlayerReady = true;
    if (window.onPlayerReadyCallback) {
        window.onPlayerReadyCallback(event);
    }
}

function onPlayerStateChange(event) {
    if (window.onPlayerStateChangeCallback) {
        window.onPlayerStateChangeCallback(event);
    }
}
