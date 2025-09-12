// Toggle the mobile navigation menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('open');
}

// Updated startSearch function to always navigate to filter.html
function startSearch() {
    window.location.href = 'filter.html';
}

// Logout function
function logout() {
    localStorage.removeItem('userEmail');
    alert('You have been logged out.');
    checkLoginState(); // Update navbar after logout
}

// Updated checkLoginState function to show logout if user is signed in
function checkLoginState() {
    const authButtonsContainer = document.getElementById('authButtons');
    authButtonsContainer.innerHTML = ''; // Clear existing content

    const userEmail = localStorage.getItem('userEmail');

    if (userEmail) {
        // User is signed in → show welcome message and logout button
        const welcomeMessage = document.createElement('span');
        welcomeMessage.className = 'welcome-message';
        welcomeMessage.textContent = `Welcome, ${userEmail.split('@')[0]}`;

        const logoutButton = document.createElement('button');
        logoutButton.className = 'auth-btn';
        logoutButton.textContent = 'Logout';
        logoutButton.onclick = logout;

        authButtonsContainer.appendChild(welcomeMessage);
        authButtonsContainer.appendChild(logoutButton);
    } else {
        // User is not signed in → show Sign In and Sign Up links
        const signinButton = document.createElement('a');
        signinButton.href = 'signin.html';
        signinButton.className = 'auth-btn';
        signinButton.textContent = 'Sign In';

        const signupButton = document.createElement('a');
        signupButton.href = 'signup.html';
        signupButton.className = 'auth-btn';
        signupButton.textContent = 'Sign Up';

        authButtonsContainer.appendChild(signinButton);
        authButtonsContainer.appendChild(signupButton);
    }
}

// Run the checkLoginState function on every page load
document.addEventListener('DOMContentLoaded', checkLoginState);
