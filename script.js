/**
 * UI CONTROLS: Accessibility & Modals
 */
const toggleBtn = document.getElementById('accessible-toggle');
const modal = document.getElementById('modal-overlay');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('accessible');
    toggleBtn.textContent = document.body.classList.contains('accessible') 
        ? "Normal Mode" 
        : "Accessibility Mode";
});

const toggleModal = (show) => modal.style.display = show ? 'flex' : 'none';

document.querySelector('.close-modal').onclick = () => toggleModal(false);
document.getElementById('modal-close-btn').onclick = () => toggleModal(false);

/**
 * FORM VALIDATION LOGIC
 */
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const validateInput = (input, errorDisplay) => {
    const isValid = emailRegex.test(input.value);
    
    if (input.value === "") {
        input.style.borderColor = "#ddd";
        errorDisplay.style.display = 'none';
    } else if (!isValid) {
        input.style.borderColor = "var(--error-color)";
        errorDisplay.textContent = "Invalid email format (e.g., name@mail.com)";
        errorDisplay.style.display = 'block';
    } else {
        input.style.borderColor = "var(--success-color)";
        errorDisplay.style.display = 'none';
    }
    return isValid;
};

// Elements
const regForm = document.getElementById('regForm');
const contactForm = document.getElementById('contactForm');
const regEmail = document.getElementById('regEmail');
const contactEmail = document.getElementById('emailInput');

// Live Validation on Input
regEmail.addEventListener('input', () => validateInput(regEmail, document.getElementById('reg-error')));
contactEmail.addEventListener('input', () => validateInput(contactEmail, document.getElementById('error-message')));

// Form Submissions
regForm.onsubmit = (e) => {
    e.preventDefault();
    if (validateInput(regEmail, document.getElementById('reg-error'))) {
        toggleModal(true);
        regForm.reset();
    }
};

contactForm.onsubmit = (e) => {
    e.preventDefault();
    if (validateInput(contactEmail, document.getElementById('error-message'))) {
        alert("Message sent successfully!");
        contactForm.reset();
    }
};