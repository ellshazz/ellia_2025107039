const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const rememberMe = document.getElementById("rememberMe");
const usernameInput = document.getElementById("username");

// This is the password
// Username: admin
// Password: admin123

// password toggle
togglePassword.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    this.classList.toggle("bi-eye-slash");
    this.classList.toggle("bi-eye-fill");
});

// Username
window.addEventListener("load", () => {
    const savedUser = localStorage.getItem("savedUser");
    if (savedUser) {
        usernameInput.value = savedUser;
        rememberMe.checked = true;
    }
});

// Validation
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = usernameInput.value.trim();
    const pass = passwordInput.value.trim();

    if (user === "" || pass === "") {
        errorMsg.style.color = "#ff0000";
        errorMsg.textContent = "Please enter username and password!";
        return;
    }

    // username & pass
    if (user !== "admin" || pass !== "admin123") {
        errorMsg.style.color = "#ff0000";
        errorMsg.textContent = "Incorrect username or password!";
        return;
    }

    // save username if check the box
    if (rememberMe.checked) {
        localStorage.setItem("savedUser", user);
    } else {
        localStorage.removeItem("savedUser");
    }

    // Success
    errorMsg.style.color = "#0a4d1dff";
    errorMsg.textContent = "Login successful!";

    setTimeout(() => {
        window.location.href = "home.html";
    }, 1000);
});