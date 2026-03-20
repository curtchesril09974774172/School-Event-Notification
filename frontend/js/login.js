// Login page functionality
import { login, saveToken, isAdmin } from './api';
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
function clearMessages() {
    errorMessage.textContent = '';
    successMessage.textContent = '';
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
}
function showError(message) {
    clearMessages();
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}
function showSuccess(message) {
    clearMessages();
    successMessage.textContent = message;
    successMessage.style.display = 'block';
}
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessages();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try {
        const response = await login(email, password);
        showSuccess('Login successful! Redirecting...');
        saveToken(response.token, response.user);
        setTimeout(() => {
            if (isAdmin()) {
                window.location.href = '/admin.html';
            }
            else {
                window.location.href = '/events.html';
            }
        }, 1000);
    }
    catch (error) {
        showError(error.message || 'Login failed. Please try again.');
    }
});
