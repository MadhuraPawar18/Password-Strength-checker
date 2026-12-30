
const password = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const suggestion = document.getElementById("suggestion");

// Show or hide password
toggleBtn.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        password.type = "password";
        toggleBtn.textContent = "Show";
    }

});

// Check password strength
password.addEventListener("input", function () {

    const value = password.value;

    const hasLength = value.length >= 8;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[^A-Za-z0-9]/.test(value);

    updateRequirement("length", hasLength, "At least 8 characters");
    updateRequirement("uppercase", hasUpper, "One uppercase letter");
    updateRequirement("lowercase", hasLower, "One lowercase letter");
    updateRequirement("number", hasNumber, "One number");
    updateRequirement("special", hasSpecial, "One special character");

    const score = [
        hasLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSpecial
    ].filter(Boolean).length;

    strengthBar.style.width = (score * 20) + "%";

    if (value.length === 0) {
        strengthText.textContent = "Not Checked";
        strengthBar.style.width = "0%";
        suggestion.textContent = "";
    }
    else if (score <= 2) {
        strengthText.textContent = "Weak";
        strengthBar.style.background = "red";
        suggestion.textContent = "Add more characters and improve password complexity.";
    }
    else if (score <= 4) {
        strengthText.textContent = "Medium";
        strengthBar.style.background = "orange";
        suggestion.textContent = "Add the missing password requirements.";
    }
    else {
        strengthText.textContent = "Strong";
        strengthBar.style.background = "green";
        suggestion.textContent = "Good! Your password meets all five basic requirements.";
    }

});

// Update requirement display
function updateRequirement(id, condition, text) {

    const element = document.getElementById(id);

    if (condition) {
        element.textContent = "✔ " + text;
        element.style.color = "green";
    } else {
        element.textContent = "✖ " + text;
        element.style.color = "red";
    }

}

// Generate strong password
document.getElementById("generateBtn").addEventListener("click", function () {

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*";

    const all = upper + lower + numbers + special;

    // Use cryptographically secure random values
    const randomIndex = (max) => {
        const array = new Uint32Array(1);
        const limit = Math.floor(4294967296 / max) * max;

        let n;
        do {
            crypto.getRandomValues(array);
            n = array[0];
        } while (n >= limit);

        return n % max;
    };

    const chars = [
        upper[randomIndex(upper.length)],
        lower[randomIndex(lower.length)],
        numbers[randomIndex(numbers.length)],
        special[randomIndex(special.length)]
    ];

    while (chars.length < 16) {
        chars.push(all[randomIndex(all.length)]);
    }

    // Shuffle password characters
    for (let i = chars.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    password.value = chars.join("");

    password.dispatchEvent(new Event("input"));

});
