// password------------------
function togglePassword(id) {
    let field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}


function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
}

// signup---------------
document.getElementById("signupForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    clearErrors();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let city = document.getElementById("city").value.trim();
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    let valid = true;

    // name----------
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    // email------------
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Invalid email format";
        valid = false;
    }

    // phone Number------------
    if (!/^\d{10}$/.test(phone)) {
        document.getElementById("phoneError").innerText = "Phone must be 10 digits";
        valid = false;
    }

    // CITY--------------
    if (!/^[A-Za-z ]+$/.test(city)) {
        document.getElementById("cityError").innerText = "Only alphabets allowed";
        valid = false;
    }

    // Password-----------
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
        document.getElementById("passwordError").innerText =
            "Password must be 8+ chars with letters & numbers";
        valid = false;
    }

    // Confirm Password-------
    if (password !== confirm) {
        document.getElementById("passwordError").innerText =
            "Passwords do not match";
        valid = false;
    }

    // success---------------
    if (valid) {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        alert("Signup successful!");
        window.location.href = "signin.html";
    }
});


// Sign In----------
document.getElementById("signinForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    clearErrors();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");

    // email format checking---------
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("loginEmailError").innerText = "Invalid email";
        return;
    }

    // Authentication checking-----
    if (email === storedEmail && password === storedPassword) {
        localStorage.setItem("isLoggedIn", "true"); 
        window.location.href = "landing.html";
    }
    else {
        document.getElementById("loginError").innerText =
            "Invalid email or password";
    }
});