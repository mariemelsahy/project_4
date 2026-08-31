function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const users = JSON.parse(localStorage.getItem('users')) || {};

    if (users[email] && users[email].password === password) {
        localStorage.setItem('loggedInUser', JSON.stringify(users[email]));
        if (typeof loggedIn !== 'undefined') {
            loggedIn = true;
        }
        localStorage.setItem('loggedIn', true);
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password.');
    }
}
