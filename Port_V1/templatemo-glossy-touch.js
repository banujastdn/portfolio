let currentPage = 'About';

        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}')`) {
                    link.classList.add('active');
                }
            });
            
            currentPage = pageId;
            
            // Move footer to the active page
            const footer = document.getElementById('footer');
            const activePage = document.getElementById(pageId);
            activePage.appendChild(footer);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Initialize footer position
        window.addEventListener('DOMContentLoaded', () => {
            const footer = document.getElementById('footer');
            const homePage = document.getElementById('About');
            homePage.appendChild(footer);
        });

        // Add interactive parallax effect to background shapes
        document.addEventListener('mousemove', (e) => {
            const shapes = document.querySelectorAll('.shape');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.5;
                const xPos = (x - 0.5) * speed * 20;
                const yPos = (y - 0.5) * speed * 20;
                shape.style.transform = `translate(${xPos}px, ${yPos}px)`;
            });
        });

        // Add scroll-based animations
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.bg-shapes');
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        });

        // Add click ripple effect to glass elements
        document.querySelectorAll('.glass').forEach(element => {
            element.addEventListener('click', function(e) {
                const ripple = document.createElement('div');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Form submission handling
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(46, 204, 113, 0.9);
                color: white;
                padding: 20px 40px;
                border-radius: 10px;
                backdrop-filter: blur(20px);
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;
            successMsg.textContent = 'Message sent successfully! We\'ll get back to you soon.';
            
            document.body.appendChild(successMsg);
            
            // Remove message after 3 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
            
            // Reset form
            this.reset();
        });

        // Add fade in animation
        const fadeStyle = document.createElement('style');
        fadeStyle.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(fadeStyle);

        const plusButtons = document.querySelectorAll(".plus-btn");
const detailPanels = document.querySelectorAll(".internship-details");

plusButtons.forEach(button => {
    button.addEventListener("click", () => {

        const targetId = button.dataset.target;
        const targetPanel = document.getElementById(targetId);

        const isAlreadyOpen = targetPanel.classList.contains("active");

        // Fermer tous les cadres
        detailPanels.forEach(panel => {
            panel.classList.remove("active");
        });

        // Réinitialiser les boutons
        plusButtons.forEach(btn => {
            btn.textContent = "+";
        });

        // Ouvrir le cadre sélectionné
        if (!isAlreadyOpen) {
            targetPanel.classList.add("active");
            button.textContent = "−";
        }
    });
});

// Fermer les détails lorsqu'on change de page
const navLinks = document.querySelectorAll(".nav-link");

document.querySelectorAll('header a, header button').forEach(link => {
    link.addEventListener('click', () => {

        // Ne pas fermer si on clique sur le bouton +
        if (link.classList.contains('plus-btn')) return;

        // Fermer les cadres
        document.querySelectorAll('.internship-details').forEach(panel => {
            panel.classList.remove('active');
        });

        // Réinitialiser les boutons +
        document.querySelectorAll('.plus-btn').forEach(button => {
            button.textContent = '+';
        });
    });
});


const projectCards = document.querySelectorAll('.Projects-card');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');




projectCards.forEach(card => {

    card.style.cursor = 'pointer';

    card.addEventListener('click', () => {

        document.getElementById('modalCategory').textContent =
            card.dataset.category || '';

        document.getElementById('modalDate').textContent =
            card.dataset.modalDate || '';

        document.getElementById('modalTitle').textContent =
            card.dataset.modalTitle || '';

        document.getElementById('modalDescription').innerHTML =
            card.dataset.modalDescription || '';

        // Images
        const images = (card.dataset.modalImages || '')
            .split(',')
            .filter(img => img.trim());

        const imageContainer = document.getElementById('modalImages');
        imageContainer.innerHTML = '';

        images.forEach(image => {
            const frame = document.createElement('div');
            frame.classList.add('modal-image-frame');

            const img = document.createElement('img');
            img.src = image.trim();
            img.classList.add('modal-gallery-image');

            frame.appendChild(img);
            imageContainer.appendChild(frame);
        });

        // Tags
        const tags = document.getElementById('modalTags');
        tags.innerHTML = '';

        if (card.dataset.tags) {
            card.dataset.tags.split(',').forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag.trim();
                tags.appendChild(span);
            });
        }

        // Download Report
        let reportButton = document.getElementById('modalReport');

        if (reportButton) {
            reportButton.remove();
        }

        if (card.dataset.modalReport) {
            reportButton = document.createElement('a');

            reportButton.id = 'modalReport';
            reportButton.href = card.dataset.modalReport;
            reportButton.download = '';
            reportButton.classList.add('download-report');

            reportButton.innerHTML = `
                <i class="fas fa-file-pdf"></i>
                Download Report
                <i class="fas fa-download"></i>
            `;

            document.getElementById('modalDescription')
                .insertAdjacentElement('afterend', reportButton);
        }

        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeProjectModal);

projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
});



const beyondItems = document.querySelectorAll('.beyond-item');
const beyondModal = document.getElementById('beyondModal');
const beyondClose = document.getElementById('beyondClose');

const modalTitle = document.getElementById('beyondModalTitle');
const modalDescription = document.getElementById('beyondModalDescription');
const modalImage = document.getElementById('beyondModalImg');

function closeBeyondModal() {
    beyondModal.classList.remove('active');
    document.body.style.overflow = '';
}

beyondItems.forEach(item => {
    item.addEventListener('click', () => {

        modalTitle.textContent = item.dataset.title;
        modalDescription.textContent = item.dataset.description;
        modalImage.src = item.dataset.image;
        modalImage.alt = item.dataset.title;

        beyondModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

beyondClose.addEventListener('click', closeBeyondModal);

beyondModal.addEventListener('click', (event) => {
    if (event.target === beyondModal) {
        closeBeyondModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeBeyondModal();
    }
});
