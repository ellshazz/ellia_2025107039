const registerForm = document.getElementById("registerForm");
const errorMsg = document.getElementById("errorMsg");
const togglePasswords = document.querySelectorAll(".togglePassword");

//This is the password
//Username: admin
//Password: admin123


// password
togglePasswords.forEach(icon => {
    icon.addEventListener("click", function () {
        const input = this.previousElementSibling;
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        this.classList.toggle("bi-eye-slash");
        this.classList.toggle("bi-eye-fill");
    });
});

// Register form validation
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!username || !email || !password || !confirmPassword) {
        errorMsg.style.color = "#ff0000";
        errorMsg.textContent = "All fields are required!";
        return;
    }

    if (password !== confirmPassword) {
        errorMsg.style.color = "#ff0000";
        errorMsg.textContent = "Passwords do not match!";
        return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    errorMsg.style.color = "#0a4d1dff";
    errorMsg.textContent = "Registration successful! Redirecting to login...";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
});
