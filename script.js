const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode') 
        ? 'Toggle Light Mode' 
        : 'Toggle Dark Mode';
});

const editJobBtn = document.getElementById('editJobBtn');
const jobTitleElement = document.getElementById('jobTitle');

editJobBtn.addEventListener('click', () => {
    const newTitle = prompt('Enter new job title:', jobTitleElement.textContent);
    if (newTitle && newTitle.trim() !== '') {
        jobTitleElement.textContent = newTitle.trim();
    }
});

const toggleSkillsBtn = document.getElementById('toggleSkillsBtn');
const skillsSection = document.getElementById('skillsSection');
const skillsList = document.getElementById('skillsList');

let skillsVisible = true;

toggleSkillsBtn.addEventListener('click', () => {
    skillsVisible = !skillsVisible;
    
    if (skillsVisible) {
        skillsList.style.display = 'block';
        toggleSkillsBtn.textContent = 'Hide Skills';
    } else {
        skillsList.style.display = 'none';
        toggleSkillsBtn.textContent = 'Show Skills';
    }
});

const msgBox = document.getElementById('msgBox');
const counter = document.getElementById('counter');
const maxLength = msgBox.maxLength;

msgBox.addEventListener('input', () => {
    const remaining = maxLength - msgBox.value.length;
    counter.textContent = remaining;
    if (remaining < 20) {
        counter.style.color = 'red';
    } else if (remaining < 50) {
        counter.style.color = 'orange';
    } else {
        counter.style.color = '#0077cc';
    }
});

function validateForm() {
    const nameField = document.getElementById('nameField');
    const emailField = document.getElementById('emailField');
    
    if (!nameField.value.trim()) {
        alert('Please enter your name.');
        nameField.focus();
        return false;
    }
    
    if (!emailField.value.trim()) {
        alert('Please enter your email address.');
        emailField.focus();
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value)) {
        alert('Please enter a valid email address.');
        emailField.focus();
        return false;
    }
    
    if (!msgBox.value.trim()) {
        alert('Please enter a message.');
        msgBox.focus();
        return false;
    }
    
    alert('Form submitted successfully!');
    return true;
}

const dateDisplay = document.getElementById('dateDisplay');
const today = new Date();
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
dateDisplay.textContent = today.toLocaleDateString('en-US', options);

const calculateAgeBtn = document.getElementById('calculateAge');
const birthYearInput = document.getElementById('birthYear');
const ageResult = document.getElementById('ageResult');

calculateAgeBtn.addEventListener('click', () => {
    const birthYear = parseInt(birthYearInput.value);
    const currentYear = new Date().getFullYear();
    
    if (!birthYear || birthYear < 1900 || birthYear > currentYear) {
        ageResult.textContent = 'Please enter a valid birth year between 1900 and ' + currentYear;
        ageResult.style.color = 'red';
        return;
    }
    
    const age = currentYear - birthYear;
    ageResult.textContent = `Your age is ${age} years old (as of ${currentYear})`;
    ageResult.style.color = '#0077cc';
});

const profileImg = document.getElementById('profileImg');

profileImg.addEventListener('mouseenter', () => {
    profileImg.style.transform = 'scale(1.05)';
    profileImg.style.transition = 'transform 0.3s ease';
});

profileImg.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'scale(1)';
});

counter.textContent = maxLength;