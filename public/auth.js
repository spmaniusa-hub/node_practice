const API_URL = "http://localhost:3000";

// ======================================
// 1. USER REGISTRATION
// ======================================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Collect values from registration form
    const user = {
        name: document.getElementById("registerName").value,
        email: document.getElementById("registerEmail").value,
        password: document.getElementById("registerPassword").value
    };

    try {

        // Send registration details to backend
        const response = await fetch(`${API_URL}/api/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.json();

        // Check whether registration was successful
        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);

        // Clear registration form
        registerForm.reset();

    } catch (error) {

        alert(error.message);

    }

});


// ======================================
// 2. USER LOGIN
// ======================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Collect login details
    const user = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    try {

        // Send login details to backend
        const response = await fetch(`${API_URL}/api/login`, {
            method: "POST",

            // Required to receive and store session cookie
            credentials: "include",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        });

        const result = await response.json();

        // Check login response
        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);

        // Redirect to Student Management page
        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);

    }

});