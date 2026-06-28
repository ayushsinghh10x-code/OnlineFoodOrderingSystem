// Register User
function signup() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || phone === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    const user = {
        name,
        email,
        phone,
        password
    };

    localStorage.setItem("foodieUser", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "login.html";
}

// Login User
function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("foodieUser"));

    if (!user) {
        alert("No account found. Please Sign Up.");
        return;
    }

    if (email === user.email && password === user.password) {

        localStorage.setItem("loggedIn", "true");

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password");

    }
}

// Logout
function logout() {

    localStorage.removeItem("loggedIn");

    alert("Logged Out");

    window.location.href = "login.html";
}