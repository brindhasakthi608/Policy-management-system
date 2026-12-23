
function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
}

function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        document.getElementById("registerMessage").textContent =
            "Passwords do not match!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("policyUsers")) || [];

    if (users.some(user => user.email === email)) {
        document.getElementById("registerMessage").textContent =
            "Email already exists!";
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("policyUsers", JSON.stringify(users));

    alert("Registration successful! Please login.");
    registerForm.reset();
    showLogin();
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("policyUsers")) || [];

    const user = users.find(
        item => item.email === email && item.password === password
    );

    if (!user) {
        document.getElementById("loginMessage").textContent =
            "Invalid email or password!";
        return;
    }

    localStorage.setItem("policyLoggedUser", user.name);

    // OPEN DASHBOARD
    document.querySelector(".auth-container").style.display = "none";
    document.getElementById("dashboardPage").style.display = "block";

    document.getElementById("welcomeUser").textContent =
        "Welcome, " + user.name;

    updateDashboard();
});

function logout() {
    localStorage.removeItem("policyLoggedUser");

    document.getElementById("dashboardPage").style.display = "none";
    document.querySelector(".auth-container").style.display = "flex";

    document.getElementById("loginForm").reset();
    showLogin();
}

function openModule(moduleName) {
    document.getElementById("moduleTitle").textContent = moduleName;

    document.getElementById("moduleContent").innerHTML = `
        <div class="welcome-card">
            <h2>${moduleName}</h2>
            <p>${moduleName} section selected.</p>
        </div>
    `;
}

function updateDashboard() {
    const policies = JSON.parse(localStorage.getItem("policies")) || [];
    const customers = JSON.parse(localStorage.getItem("customers")) || [];

    document.getElementById("totalPolicies").textContent = policies.length;

    document.getElementById("activePolicies").textContent =
        policies.filter(p => p.status === "Active").length;

    document.getElementById("totalCustomers").textContent =
        customers.length;

    document.getElementById("pendingPayments").textContent =
        policies.filter(p => !p.paid && p.status === "Active").length;
}

// If user is already logged in
window.addEventListener("DOMContentLoaded", function() {
    const loggedUser = localStorage.getItem("policyLoggedUser");

    if (loggedUser) {
        document.querySelector(".auth-container").style.display = "none";
        document.getElementById("dashboardPage").style.display = "block";

        document.getElementById("welcomeUser").textContent =
            "Welcome, " + loggedUser;

        updateDashboard();
    }
});
