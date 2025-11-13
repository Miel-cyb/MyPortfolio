document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuIcon = document.querySelector('.menu-icon .menu');
    const navSection = document.querySelector('.nav-section');
    if (menuIcon && navSection) {
        menuIcon.addEventListener('click', () => {
            navSection.classList.toggle('active');
        });
    }

    // Smooth scrolling for scroll-links
    const scrollLinks = document.querySelectorAll('.scroll-link');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            const currentPath = window.location.pathname.split('/').pop();
            const linkPath = href.split('#')[0];

            // If link is to a different page, let the browser handle it
            if (linkPath && currentPath !== linkPath) {
                return;
            }
            
            e.preventDefault();
            const targetId = href.substring(href.indexOf('#'));
            const target = document.querySelector(targetId);

            if(target){
              const offsetTop = target.offsetTop;

              window.scrollTo({
                  top: offsetTop,
                  behavior: 'smooth'
              });
            }

            // if it is a mobile nav, close it after click.
            if(navSection && navSection.classList.contains('active')){
                navSection.classList.remove('active');
            }
        });
    });

    // Show/hide scroll to top link
    const topLink = document.querySelector('.top-link');
    if (topLink) {
        window.addEventListener('scroll', function(){
            const scrollHeight = window.pageYOffset;
            if(scrollHeight > 500){
                topLink.classList.add('show-link');
            }
            else{
                topLink.classList.remove('show-link');
            }
        });
    }


    // Tab switching functionality for both education/skills and projects
    const tabContainers = document.querySelectorAll('.education-skills, #projects');
    tabContainers.forEach(container => {
        const tabButtons = container.querySelectorAll('.tab-button');
        const tabContents = container.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.dataset.tab;
                const targetContent = container.querySelector('#' + tabId);

                // Update button active state
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update content active state
                tabContents.forEach(content => content.classList.remove('active'));
                if(targetContent){
                    targetContent.classList.add('active');
                }
            });
        });
    });


    // 'View More' functionality for experience section
    const experienceItems = document.querySelectorAll('.profile');
    experienceItems.forEach(item => {
        const viewMoreBtn = item.querySelector('.view-more-btn');
        const hiddenLis = item.querySelectorAll('li.hidden');

        if(viewMoreBtn) {
            if(hiddenLis.length > 0) {
                viewMoreBtn.addEventListener('click', () => {
                    const isExpanded = viewMoreBtn.textContent === 'View Less';
                    hiddenLis.forEach(li => {
                        li.style.display = isExpanded ? 'none' : 'list-item';
                    });
                    viewMoreBtn.textContent = isExpanded ? 'View More' : 'View Less';
                });
                // Initial state
                hiddenLis.forEach(li => li.style.display = 'none');
                viewMoreBtn.textContent = 'View More';
            } else {
                viewMoreBtn.style.display = 'none';
            }
        }
    });

    // Alternating text for portfolio
    const portfolioEl = document.querySelector('.portfolio');
    if (portfolioEl) {
        const portfolioTexts = [
            "Human-Computer Interaction",
            "Data-Driven Decision-Making",
            "Computational Modeling",
            "Human-Centered AI"
        ];
        let textIndex = 0;
        setInterval(() => {
            textIndex = (textIndex + 1) % portfolioTexts.length;
            portfolioEl.textContent = portfolioTexts[textIndex];
        }, 2000); // Change text every 2 seconds
    }
});