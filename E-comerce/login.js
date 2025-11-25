// ----------------------
// ALERT MESSAGE FUNCTION
// ----------------------
function showAlert(message, type) {
    const alertBox = document.getElementById("alertBox");
    alertBox.style.display = "block";
    alertBox.className = `alert ${type}`;
    alertBox.textContent = message;

    setTimeout(() => {
        alertBox.style.display = "none";
    }, 2500);
}

// ----------------------
// FORM MODE SWITCH (Login / Signup)
// ----------------------
let isSignup = false;

document.getElementById("toggleForm").addEventListener("click", () => {
    isSignup = !isSignup;

    document.getElementById("title").textContent = isSignup ? "Signup" : "Login";
    document.getElementById("submitBtn").textContent = isSignup ? "Register" : "Login";
    document.getElementById("toggleForm").textContent = isSignup ? "Already have an account?" : "Create New Account?";

    // Show/Hide Fields
    document.getElementById("fullName").style.display = isSignup ? "block" : "none";
    document.getElementById("address").style.display = isSignup ? "block" : "none";
});

// ----------------------
// GET USERS FROM JSON (localStorage)
// ----------------------
let users = JSON.parse(localStorage.getItem("users")) || [];

// ----------------------
// FORM SUBMIT
// ----------------------
document.getElementById("submitBtn").addEventListener("click", () => {

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        showAlert("Email and Password are required!", "error");
        return;
    }

    // ----------------------
    // SIGNUP
    // ----------------------
    if (isSignup) {
        if (!fullName || !address) {
            showAlert("All fields must be filled!", "error");
            return;
        }

        const alreadyExists = users.some(user => user.email === email);

        if (alreadyExists) {
            showAlert("Email already registered!", "error");
            return;
        }

        const newUser = { fullName, email, address, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        showAlert("Signup successful!", "success");

        // Clear fields
        document.getElementById("fullName").value = "";
        document.getElementById("address").value = "";
        document.getElementById("password").value = "";

        return;
    }

    // ----------------------
    // LOGIN
    // ----------------------
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        showAlert("Incorrect email or password!", "error");
        return;
    }

    showAlert("Login successful! Redirecting...", "success");

    setTimeout(() => {
        window.location.href = "check.html"; // change page
    }, 2500);
});
