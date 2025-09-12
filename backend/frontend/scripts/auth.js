document.addEventListener('DOMContentLoaded', () => {
    const BASE_URL = window.location.hostname === 'localhost'
        ? 'http://localhost:3800'
        : 'https://your-backend.onrender.com'; // <-- Replace with your Render URL

    // Sign Up Logic
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            fetch(`${BASE_URL}/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                if (data.message === 'User registered successfully.') {
                    window.location.href = 'signin.html';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
        });
    }

    // Sign In Logic
    const signinForm = document.getElementById('signinForm');
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            fetch(`${BASE_URL}/auth/signin`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                if (data.message === 'Sign in successful.') {
                    localStorage.setItem('userEmail', email); // store email
                    window.location.href = 'filter.html';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please check your credentials and try again.');
            });
        });
    }
});
