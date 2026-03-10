/**
 * Login Page Script
 * Handles login form submission
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const loginBtn = document.getElementById('login-btn');
    const msgBox = document.getElementById('msg-box');

    if (!form) {
        console.error('Login form not found!');
        return;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        console.log('🔐 Login form submitted');
        
        // Clear previous messages
        if (msgBox) msgBox.innerHTML = '';
        
        // Get form data
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        console.log('📧 Email:', email);

        // Validate
        if (!email || !password) {
            showMessage('Please enter both email and password', 'error');
            return;
        }

        // Show loading
        if (loginBtn) {
            loginBtn.disabled = true;
            loginBtn.textContent = 'Logging in...';
        }

        try {
            console.log('📡 Calling API.login...');
            
            // Call API
            const result = await API.login({ email, password });
            
            console.log('📬 Login response:', result);

            if (result.success) {
                console.log('✅ Login successful!');
                
                // Save user
                Auth.save(result.user);
                
                // Show success message
                showMessage('Login successful! Redirecting...', 'success');
                
                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
                
            } else {
                console.error('❌ Login failed:', result.error);
                showMessage(result.error || 'Login failed', 'error');
                
                // Reset button
                if (loginBtn) {
                    loginBtn.disabled = false;
                    loginBtn.textContent = 'Login';
                }
            }
            
        } catch (error) {
            console.error('💥 Login error:', error);
            showMessage('Network error. Please try again.', 'error');
            
            // Reset button
            if (loginBtn) {
                loginBtn.disabled = false;
                loginBtn.textContent = 'Login';
            }
        }
    });

    function showMessage(msg, type) {
        if (!msgBox) return;
        
        const className = type === 'success' ? 'msg-success' : 'msg-error';
        msgBox.innerHTML = `<div class="${className}">${msg}</div>`;
        
        console.log(`${type === 'success' ? '✅' : '❌'} ${msg}`);
    }
});
