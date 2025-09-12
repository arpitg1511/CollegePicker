// Toggle the mobile navigation menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('open');
}

// Start search button
function startSearch() {
    window.location.href = 'filter.html';
}

// Logout
function logout() {
    localStorage.removeItem('userEmail');
    alert('You have been logged out.');
    checkLoginState(); // update navbar
}

// Navbar login state
function checkLoginState() {
    const authButtonsContainer = document.getElementById('authButtons');
    authButtonsContainer.innerHTML = '';

    const userEmail = localStorage.getItem('userEmail');

    if (userEmail) {
        // User is signed in → show welcome message + logout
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
        // User is not signed in → show Sign In and Sign Up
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

// Run on every page load
document.addEventListener('DOMContentLoaded', checkLoginState);
