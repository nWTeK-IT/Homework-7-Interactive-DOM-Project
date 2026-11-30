const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// contact form validation
const form = document.querySelector('#contact-form');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const fields = form.querySelectorAll("[required]");

        fields.forEach(function(field) {
            const errorElement = document.querySelector(`#${field.id}-error`);

            if (field.value.trim() === "") {
                errorElement.textContent = "This field is required.";
            } else if (!field.validity.valid) {
                errorElement.textContent = "Please enter a valid email address.";
            } else {
                errorElement.textContent = "";
            }
        });
    });

    // Clear errors when corrected
    form.addEventListener("input", function(event) {
        const field = event.target;
        const errorElement = document.querySelector(`#${field.id}-error`);

        if (errorElement && field.value.trim() !== "" && field.validity.valid) {
            errorElement.textContent = "";
        }
    });
    
}

// Github API
const githubInfo = document.querySelector('#github-info');

if (githubInfo) {
    fetch("https://api.github.com/users/nWTeK-IT")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load GitHub profile.");
        }
        return response.json();
    })
    .then(data => {
        githubInfo.textContent =
        `Username: ${data.login} | Public Repositories: ${data.public_repos}`;

    })
    .catch(error => {
        githubInfo.textContent = "GitHub information is currently unavailable.";
    });
}

//Codenote Book Opening
const bookCover = document.querySelector('#book-cover');
const openBook = document.querySelector('#open-book');

if (bookCover && openBook) {
    openBook.addEventListener('click', () => {
        bookCover.style.display = 'none';
        window.scrollTo(0, 0); // Scroll to the top of the page when the book opens
    });
}