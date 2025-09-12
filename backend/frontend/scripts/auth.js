document.addEventListener('DOMContentLoaded', () => {
    // Detect backend URL dynamically
    const BASE_URL = window.location.hostname === 'localhost'
        ? 'http://localhost:3800'
        : 'https://college-picker-backend.onrender.com'; // Replace with your Render URL

    const signupForm = document.getElementById('signupForm');
    const signinForm = document.getElementById('signinForm');

    // Sign Up
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const res = await fetch(`${BASE_URL}/auth/signup`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();
                alert(data.message);
                if (data.message === 'User registered successfully.') {
                    window.location.href = 'signin.html';
                }
            } catch (err) {
                console.error('Sign Up Error:', err);
                alert('Error signing up. Please try again.');
            }
        });
    }

    // Sign In
    if (signinForm) {
        signinForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const res = await fetch(`${BASE_URL}/auth/signin`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();
                alert(data.message);

                if (data.message === 'Sign in successful.') {
                    localStorage.setItem('userEmail', email);
                    window.location.href = 'filter.html';
                }
            } catch (err) {
                console.error('Sign In Error:', err);
                alert('Error signing in. Check credentials.');
            }
        });
    }
});
