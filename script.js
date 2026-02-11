// ------------------------------
// 1. Hamburger Menu Toggle + Auto-Close
// ------------------------------
const hamburger = document.querySelector('.hamburger');
const navBar = document.querySelector('.nav-bar');

if (hamburger && navBar) {
    hamburger.addEventListener('click', () => {
        navBar.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-bar li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navBar.classList.contains('active')) {
                navBar.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

// ------------------------------
// 2. Blog Pagination
// ------------------------------
const container = document.getElementById('blog-container');
if (container) {
    const items = Array.from(container.querySelectorAll('.blog-post'));
    const itemsPerPage = parseInt(container.dataset.pagination) || 3;
    let currentPage = 1;
    const totalPages = Math.ceil(items.length / itemsPerPage);

    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const pageNumbers = document.querySelector('.page-numbers');

    function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        items.forEach((item, index) => {
            item.style.display = index >= start && index < end ? 'block' : 'none';
        });

        if (prevBtn) prevBtn.disabled = page === 1;
        if (nextBtn) nextBtn.disabled = page === totalPages;
        if (pageNumbers) pageNumbers.textContent = `Page ${page} of ${totalPages}`;
    }

    // Event Listeners
    if (prevBtn) prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
        }
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage);
        }
    });

    // Show first page immediately
    showPage(currentPage);
}
// ------------------------testimonial pagnition
document.addEventListener('DOMContentLoaded', () => {
    function setupPagination(containerId, prevBtnId, nextBtnId, pageNumbersId, itemsPerPage = 20) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const items = Array.from(container.children);
        const totalPages = Math.ceil(items.length / itemsPerPage);
        let currentPage = 1;

        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const pageNumbers = document.getElementById(pageNumbersId);

        function showPage(page) {
            const start = (page - 1) * itemsPerPage;
            const end = start + itemsPerPage;

            items.forEach((item, index) => {
                item.style.display = index >= start && index < end ? 'block' : 'none';
            });

            if (prevBtn) prevBtn.disabled = page === 1;
            if (nextBtn) nextBtn.disabled = page === totalPages;
            if (pageNumbers) pageNumbers.textContent = `Page ${page} of ${totalPages}`;
        }

        if (prevBtn) prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentPage);
            }
        });

        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                showPage(currentPage);
            }
        });

        showPage(currentPage);
    }

    // Initialize testimonials pagination
    setupPagination('testimonials-container', 'prev-test', 'next-test', 'page-numbers-test', 20);
});

document.addEventListener("DOMContentLoaded", function () {

  function portfolioPagination() {
    const container = document.getElementById("portfolio-container");
    if (!container) return;

    const items = Array.from(container.children);
    const perPage = 15;
    const totalPages = Math.ceil(items.length / perPage);

    let page = 1;

    const prevBtn = document.getElementById("port-prev");
    const nextBtn = document.getElementById("port-next");
    const pageText = document.getElementById("port-pages");

    function show(pageNum) {
      const start = (pageNum - 1) * perPage;
      const end = start + perPage;

      items.forEach((item, i) => {
        item.style.display = (i >= start && i < end) ? "block" : "none";
      });

      if (pageText) {
        pageText.textContent = `Page ${pageNum} of ${totalPages}`;
      }

      if (prevBtn) prevBtn.disabled = pageNum === 1;
      if (nextBtn) nextBtn.disabled = pageNum === totalPages;
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (page > 1) {
          page--;
          show(page);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (page < totalPages) {
          page++;
          show(page);
        }
      });
    }

    show(page);
  }

  portfolioPagination();

});

// ------------------------------
// 3. Auto Update Footer Year
// ------------------------------
const yearSpan = document.querySelector('.footer-content p');
if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.innerHTML = `&copy; ${currentYear} FrazForge Digital Agency. All rights reserved.`;
}

// ------------------------------
// 4. Smooth Scroll for Anchors
// ------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ------------------------------
// 5. Contact Form Validation + AJAX Submit
// ------------------------------
const contactForm = document.getElementById('contact-form');
const responseContainer = document.getElementById('form-response');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        let valid = true;
        let errorMsg = '';

        if (!name.value.trim()) errorMsg += 'Name is required.\n';
        if (!email.value.trim()) errorMsg += 'Email is required.\n';
        else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email.value)) errorMsg += 'Email format is invalid.\n';
        if (!message.value.trim()) errorMsg += 'Message is required.\n';

        if (errorMsg) {
            alert(errorMsg);
            return;
        }

        const formData = new FormData(contactForm);

        fetch('submit-form.php', { method: 'POST', body: formData })
            .then(res => res.text())
            .then(data => {
                if (responseContainer) {
                    responseContainer.textContent = data;
                    responseContainer.style.color = data.includes('Thank you') ? 'green' : 'red';
                }
                if (data.includes('Thank you')) contactForm.reset();
                setTimeout(() => { if (responseContainer) responseContainer.textContent = ''; }, 5000);
            })
            .catch(err => {
                if (responseContainer) {
                    responseContainer.textContent = 'Oops! Something went wrong.';
                    responseContainer.style.color = 'red';
                }
                console.error('Error:', err);
            });
    });
}
