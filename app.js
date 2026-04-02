// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
}

// ===== Mobile Menu Toggle =====
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const spans = mobileToggle.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });
}

// ===== Set Active Nav Link =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});

// ===== Scroll Animations =====
const animateElements = document.querySelectorAll('.animate-on-scroll');
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);
animateElements.forEach(el => observer.observe(el));

// ===== Counter Animation =====
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const suffix = counter.dataset.suffix || '';
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(target * eased).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.unobserve(statsSection);
        }
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
}

// ===== Auth Page Tabs =====
const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        if (target === 'login') {
            if (loginForm) loginForm.style.display = 'block';
            if (registerForm) registerForm.style.display = 'none';
        } else {
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'block';
        }
    });
});

// ===== Star Rating =====
const stars = document.querySelectorAll('.star-rating .star');
const ratingLabel = document.querySelector('.rating-label');
const ratingLabels = ['', 'Poor', 'Below Average', 'Good', 'Very Good', 'Excellent!'];
let currentRating = 0;
stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
        const val = parseInt(star.dataset.value);
        highlightStars(val);
        if (ratingLabel) ratingLabel.textContent = ratingLabels[val];
    });
    star.addEventListener('mouseleave', () => {
        highlightStars(currentRating);
        if (ratingLabel) ratingLabel.textContent = currentRating ? ratingLabels[currentRating] : '';
    });
    star.addEventListener('click', () => {
        currentRating = parseInt(star.dataset.value);
        highlightStars(currentRating);
        if (ratingLabel) ratingLabel.textContent = ratingLabels[currentRating];
    });
});

function highlightStars(count) {
    stars.forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.value) <= count);
    });
}

// ===== Chat Functionality =====
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatMessages = document.getElementById('chatMessages');

if (chatSendBtn && chatInput && chatMessages) {
    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        const msg = document.createElement('div');
        msg.className = 'message sent';
        const now = new Date();
        const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
        msg.innerHTML = `<div>${text}</div><div class="time">${timeStr}</div>`;
        chatMessages.appendChild(msg);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
        // Simulate reply
        setTimeout(() => {
            const replies = [
                "That sounds great! Let's work on it together.",
                "I can help you with that. When are you free?",
                "Sure, I'd recommend starting with the fundamentals.",
                "Great question! Let me explain...",
                "I'll share some resources with you!",
            ];
            const reply = document.createElement('div');
            reply.className = 'message received';
            reply.innerHTML = `<div>${replies[Math.floor(Math.random() * replies.length)]}</div><div class="time">${timeStr}</div>`;
            chatMessages.appendChild(reply);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1200);
    }
    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
}

// ===== Chat Contact Selection =====
document.querySelectorAll('.chat-contact').forEach(contact => {
    contact.addEventListener('click', () => {
        document.querySelectorAll('.chat-contact').forEach(c => c.classList.remove('active'));
        contact.classList.add('active');
    });
});

// ===== Filter Chips =====
document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        chip.classList.toggle('active');
    });
});

// ===== Profile Edit Toggle =====
const editProfileBtn = document.getElementById('editProfileBtn');
const profileEditSection = document.getElementById('profileEditSection');
if (editProfileBtn && profileEditSection) {
    editProfileBtn.addEventListener('click', () => {
        const isHidden = profileEditSection.style.display === 'none' || !profileEditSection.style.display;
        profileEditSection.style.display = isHidden ? 'block' : 'none';
        editProfileBtn.textContent = isHidden ? '✕ Cancel' : '✏️ Edit Profile';
    });
}

// ===== Form Submissions =====
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = '✓ Success!';
            btn.style.background = 'var(--success)';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }
    });
});

// ===== Connect Button =====
document.querySelectorAll('.connect-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Connect')) {
            btn.textContent = '✓ Request Sent';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');
        }
    });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const el = document.querySelector(this.getAttribute('href'));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Search Box Filter (Matching Page) =====
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.mentor-card').forEach(card => {
            const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const skills = card.querySelector('.skills-tags')?.textContent.toLowerCase() || '';
            card.style.display = (name.includes(query) || skills.includes(query)) ? '' : 'none';
        });
    });
}
