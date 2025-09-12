// Toggle mobile navigation menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('open');
}

// Start search button always goes to filter page
function startSearch() {
    window.location.href = 'filter.html';
}

// Logout user
function logout() {
    localStorage.removeItem('userEmail');
    alert('You have been logged out.');
    checkLoginState(); // Update navbar
}

// Check login state and update navbar
function checkLoginState() {
    const authButtonsContainer = document.getElementById('authButtons');
    authButtonsContainer.innerHTML = ''; // Clear current buttons

    const userEmail = localStorage.getItem('userEmail');

    if (userEmail) {
        // Signed-in → welcome + logout button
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
        // Not signed-in → show Sign In / Sign Up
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

// Run navbar check on every page load
document.addEventListener('DOMContentLoaded', checkLoginState);
