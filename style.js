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

// Codenote Book Opening 
const bookCover = document.querySelector('#book-cover');
const openBook = document.querySelector('#open-book');

if (bookCover && openBook) {
    openBook.addEventListener('click', () => {
       
        openBook.disabled = true;
        window.scrollTo(0, 0);

        const finishOpening = () => {
            bookCover.hidden = true;
        };

        if (window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) {
            finishOpening();
            return;
        }

        openBook.addEventListener('transitionend',(event) => {
            if (event.propertyName === 'transform') {
                finishOpening();
            }
        });

        bookCover.classList.add('opening');

    });
}




// Interactive Codenote Notebook
const noteInput = document.querySelector('#note-input');
const addNote = document.querySelector('#add-note');
const noteList = document.querySelector('#note-list');

if (noteInput && addNote && noteList) {

    // Change input style while typing
    noteInput.addEventListener('input', () => {
        noteInput.style.borderColor =
            noteInput.value.trim() ? 'green' : 'gray';
    });

    // Add notebook entry
    addNote.addEventListener('click', () => {
        if (noteInput.value.trim() === '') {
            return;
        }

        const listItem = document.createElement('li');
        listItem.textContent = noteInput.value.trim();

        // Create remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.type = 'button';

        removeButton.addEventListener('click', () => {
            listItem.remove();
        });

        listItem.appendChild(removeButton);
        noteList.appendChild(listItem);

        noteInput.value = '';
        noteInput.style.borderColor = 'gray';
    });
}