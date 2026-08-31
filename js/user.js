let loggedIn = false;

function initUserNav() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const isLoggedIn = JSON.parse(localStorage.getItem('loggedIn'));
    const guestNav = document.getElementById('guestNav');
    const userNav = document.getElementById('userNav');
    const usernameDisplay = document.getElementById('usernameDisplay');

    if (loggedInUser && isLoggedIn) {
        loggedIn = true;
        if (usernameDisplay) {
            usernameDisplay.textContent = `Hello, ${loggedInUser.firstName}`;
        }
        if (guestNav) {
            guestNav.classList.add('is-hidden');
        }
        if (userNav) {
            userNav.classList.remove('is-hidden');
        }
    } else {
        loggedIn = false;
        if (guestNav) {
            guestNav.classList.remove('is-hidden');
        }
        if (userNav) {
            userNav.classList.add('is-hidden');
        }
    }
}

function logout() {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('loggedIn');
    loggedIn = false;
    localStorage.removeItem('cart');
    localStorage.removeItem('favorites');
    window.location.href = 'index.html';
}
