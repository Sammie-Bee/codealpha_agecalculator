// Get DOM elements
const ageForm = document.getElementById('ageForm');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const errorMessage = document.getElementById('errorMessage');
const resultSection = document.getElementById('resultSection');
const yearsDisplay = document.getElementById('years');
const monthsDisplay = document.getElementById('months');
const daysDisplay = document.getElementById('days');
const totalDaysDisplay = document.getElementById('totalDays');

// Event listener for form submission
ageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAge();
});

// Validate and calculate age
function calculateAge() {
    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Clear previous error
    clearError();

    // Validate input
    const validationError = validateDate(day, month, year);
    if (validationError) {
        showError(validationError);
        resultSection.classList.add('hidden');
        return;
    }

    // Create birthdate object
    const birthDate = new Date(year, month - 1, day);

    // Validate that date is not in future
    const today = new Date();
    if (birthDate > today) {
        showError('Birthday cannot be in the future.');
        resultSection.classList.add('hidden');
        return;
    }

    // Calculate age
    const age = calculateAgeDetails(birthDate, today);

    // Display results
    displayResults(age, birthDate, today);
}

// Validate date input
function validateDate(day, month, year) {
    // Check if all fields are filled
    if (!day || !month || !year) {
        return 'Please fill in all fields.';
    }

    // Check if day is valid
    if (day < 1 || day > 31) {
        return 'Day must be between 1 and 31.';
    }

    // Check if month is valid
    if (month < 1 || month > 12) {
        return 'Month must be between 1 and 12.';
    }

    // Check if year is valid
    if (year < 1900 || year > new Date().getFullYear()) {
        return `Year must be between 1900 and ${new Date().getFullYear()}.`;
    }

    // Check for valid date (e.g., no February 31st)
    const testDate = new Date(year, month - 1, day);
    if (testDate.getDate() !== day || testDate.getMonth() !== month - 1 || testDate.getFullYear() !== year) {
        return 'Invalid date. Please check your input (e.g., no February 31st).';
    }

    return null; // No errors
}

// Calculate age details (years, months, days)
function calculateAgeDetails(birthDate, today) {
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust if days is negative
    if (days < 0) {
        months--;
        const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += previousMonth.getDate();
    }

    // Adjust if months is negative
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}

// Calculate total days lived
function calculateTotalDays(birthDate, today) {
    const timeDifference = today - birthDate;
    const totalDays = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    return totalDays;
}

// Display results
function displayResults(age, birthDate, today) {
    yearsDisplay.textContent = age.years;
    monthsDisplay.textContent = age.months;
    daysDisplay.textContent = age.days;

    const totalDays = calculateTotalDays(birthDate, today);
    totalDaysDisplay.textContent = `You have lived for ${totalDays.toLocaleString()} days!`;

    resultSection.classList.remove('hidden');
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

// Clear error message
function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}
