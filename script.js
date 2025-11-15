// The Two Ways Curriculum - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add interactive classes to activities and discussion questions
    const activities = document.querySelectorAll('section ul li');
    activities.forEach(activity => {
        if (activity.textContent.includes('Activity:') ||
            activity.textContent.includes('Discussion:') ||
            activity.innerHTML.includes('<strong>')) {
            activity.classList.add('activity-item');
        }
    });

    // Add classes to discussion questions
    const discussionSections = document.querySelectorAll('section');
    discussionSections.forEach(section => {
        const headings = section.querySelectorAll('h3');
        headings.forEach(heading => {
            if (heading.textContent.includes('Discussion Questions')) {
                const ul = heading.nextElementSibling;
                if (ul && ul.tagName === 'UL') {
                    ul.querySelectorAll('li').forEach(li => {
                        li.classList.add('discussion-question');
                    });
                }
            }
        });
    });

    // Add progress tracking for completed sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index > 0) { // Skip overview
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = `section-${index}`;
            checkbox.className = 'section-checkbox';

            const label = document.createElement('label');
            label.htmlFor = `section-${index}`;
            label.textContent = ' Mark as completed';
            label.style.cssText = `
                display: inline-block;
                margin-left: 10px;
                font-size: 0.9rem;
                color: var(--light-text);
                cursor: pointer;
            `;

            section.querySelector('h2').appendChild(checkbox);
            section.querySelector('h2').appendChild(label);

            // Load saved progress
            const saved = localStorage.getItem(`section-${index}`);
            if (saved === 'true') {
                checkbox.checked = true;
                section.style.opacity = '0.7';
            }

            // Save progress on change
            checkbox.addEventListener('change', function() {
                localStorage.setItem(`section-${index}`, this.checked);
                section.style.opacity = this.checked ? '0.7' : '1';
            });
        }
    });

    // Add tooltips for Bible verses
    const blockquotes = document.querySelectorAll('blockquote');
    blockquotes.forEach(quote => {
        quote.title = 'Click to highlight this verse';
        quote.style.cursor = 'pointer';
        quote.addEventListener('click', function() {
            this.classList.toggle('highlighted');
        });
    });

    // Add CSS for highlighted verses
    const style = document.createElement('style');
    style.textContent = `
        blockquote.highlighted {
            background: #e8f5e8 !important;
            border-left-color: #4caf50 !important;
            transform: scale(1.02);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    // Add a simple journal feature
    const journalButton = document.createElement('button');
    journalButton.textContent = '📝 Open Journal';
    journalButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50px;
        padding: 12px 20px;
        cursor: pointer;
        box-shadow: var(--card-shadow);
        z-index: 1000;
        font-size: 14px;
    `;

    const journalModal = document.createElement('div');
    journalModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        z-index: 1001;
        justify-content: center;
        align-items: center;
    `;

    const journalContent = document.createElement('div');
    journalContent.style.cssText = `
        background: white;
        padding: 20px;
        border-radius: var(--border-radius);
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;

    journalContent.innerHTML = `
        <h3>My Learning Journal</h3>
        <textarea id="journal-entry" placeholder="Write about what you're learning this week..." style="width: 100%; height: 200px; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 4px;"></textarea>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button id="save-journal">Save</button>
            <button id="close-journal">Close</button>
        </div>
    `;

    journalModal.appendChild(journalContent);
    document.body.appendChild(journalButton);
    document.body.appendChild(journalModal);

    journalButton.addEventListener('click', () => {
        journalModal.style.display = 'flex';
        const savedEntry = localStorage.getItem('journal-entry');
        if (savedEntry) {
            document.getElementById('journal-entry').value = savedEntry;
        }
    });

    document.getElementById('close-journal').addEventListener('click', () => {
        journalModal.style.display = 'none';
    });

    document.getElementById('save-journal').addEventListener('click', () => {
        const entry = document.getElementById('journal-entry').value;
        localStorage.setItem('journal-entry', entry);
        alert('Journal entry saved!');
        journalModal.style.display = 'none';
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'j' && e.ctrlKey) {
            e.preventDefault();
            journalButton.click();
        }
    });

    // Add a progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: var(--primary-color);
        z-index: 1002;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Add animations for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });

    // Add CSS animations
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(animationStyle);
});