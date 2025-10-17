document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelector(".tabs");
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");
    const topLink = document.querySelector(".top-link");
    const dateTodaySpan = document.querySelector('.dateToday');
    const contactForm = document.querySelector('.contact-form');

    if (dateTodaySpan) {
        dateTodaySpan.textContent = new Date().getFullYear();
    }

    if (tabs) {
        tabs.addEventListener("click", (e) => {
            const id = e.target.dataset.tab;

            if (id) {
                tabButtons.forEach(btn => {
                    btn.classList.remove("active");
                });
                e.target.classList.add("active");

                tabContents.forEach(content => {
                    content.classList.remove("active");
                });
                const element = document.getElementById(id);
                if (element) {
                    element.classList.add("active");
                }
            }
        });
    }

    window.addEventListener("scroll", () => {
        const scrollHeight = window.pageYOffset;
        if (topLink) {
            if (scrollHeight > 500) {
                topLink.classList.add("show-link");
            } else {
                topLink.classList.remove("show-link");
            }
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const form = e.target;
            const data = new FormData(form);
            const action = form.action;

            try {
                const response = await fetch(action, {
                    method: 'POST',
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    alert('Your message has been sent successfully!');
                    form.reset();
                } else {
                    alert('Oops! There was a problem submitting your form.');
                }
            } catch (error) {
                alert('Oops! There was a problem submitting your form.');
            }
        });
    }
});
