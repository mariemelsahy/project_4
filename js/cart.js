let cartCount = 0;

function toggleCart(productId) {
    const isLoggedIn = JSON.parse(localStorage.getItem('loggedIn'));

    if (!isLoggedIn) {
        redirectTo('login.html');
        return;
    }
    const product = products.find(p => p.id === productId);
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (product.isInCart) {
        product.isInCart = false;
        product.quantity = 0;
        const index = cart.findIndex(p => p.id === productId);
        if (index > -1) cart.splice(index, 1);
    } else {
        product.isInCart = true;
        product.quantity = 1;
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            image: product.image,
            quantity: product.quantity
        });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    saveCartAndFavorites();
    updateCartDropdown();
    updateCartCount();
    renderProducts(products);
}

function toggleFavorite(productId) {
    const isLoggedIn = JSON.parse(localStorage.getItem('loggedIn'));

    if (!isLoggedIn) {
        redirectTo('login.html');
        return;
    }

    const product = products.find(p => p.id === productId);

    if (product.isFavorite) {
        removeFavorite(productId);
    } else {
        product.isFavorite = true;
        saveCartAndFavorites();
        const productCardHeart = document.querySelector(`.fa-heart[onclick="toggleFavorite(${productId})"]`);
        if (productCardHeart) {
            productCardHeart.classList.add('active');
        }
    }

    renderProducts(products);
    if (isCartPage()) {
        renderFavoriteItems();
    }
}

function toggleCartDropdown() {
    const cartDropdownTrigger = document.getElementById('cartDropdown');
    if (!cartDropdownTrigger) {
        return;
    }
    const cartDropdown = document.getElementById('cartDropdownMenu') || cartDropdownTrigger.nextElementSibling;
    if (cartDropdown) {
        cartDropdown.classList.toggle('show');
    }
}

function updateCartCount() {
    const cartCountEl = document.getElementById('cartCount');
    if (!cartCountEl) {
        return;
    }
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountEl.textContent = cartCount;
}

function updateCartDropdown() {
    const cartDropdownItems = document.getElementById('cartDropdownItems');
    if (!cartDropdownItems) {
        return;
    }
    const cartItems = products.filter(product => product.isInCart);
    cartDropdownItems.innerHTML = '';

    if (cartItems.length === 0) {
        cartDropdownItems.innerHTML = '<p style="text-align: center;">Your cart is empty.</p>';
    } else {
        cartItems.forEach(item => {
            const cartItem = `
                <div class="cart-item_dd mb-2 p-2">
                    <div class="item-info ml-2">
                        <h6 class="mb-0">${item.name}</h6>
                        <p class="mb-0">Price: $<span id="itemPrice${item.id}">${item.price * item.quantity}</span></p>
                    </div>
                    <div class="qty-controls">
                        <button class="btn btn-sm btn-outline-secondary" onclick="decreaseQuantity(${item.id})">-</button>
                        <span id="itemQuantity${item.id}" class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                </div>`;
            cartDropdownItems.insertAdjacentHTML('beforeend', cartItem);
        });
    }
    updateCartCount();
}

function increaseQuantity(productId) {
    const product = products.find(p => p.id === productId);
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    product.quantity++;
    const cartItem = cart.find(p => p.id === productId);
    if (cartItem) {
        cartItem.quantity = product.quantity;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    const qtyEl = document.getElementById(`itemQuantity${productId}`);
    const priceEl = document.getElementById(`itemPrice${productId}`);
    if (qtyEl) qtyEl.textContent = product.quantity;
    if (priceEl) priceEl.textContent = product.price * product.quantity;
    updateCartDropdown();
    if (isCartPage()) {
        renderCartItems();
    }
}

function decreaseQuantity(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);
    if (product && product.isInCart) {
        product.quantity--;
        if (product.quantity <= 0) {
            product.isInCart = false;
            const index = cart.findIndex(p => p.id === productId);
            if (index > -1) {
                cart.splice(index, 1);
            }
            const productCardButton = document.querySelector(`button[onclick="toggleCart(${productId})"]`);
            if (productCardButton) {
                productCardButton.textContent = 'Add to Cart';
                productCardButton.classList.remove('btn-outline-danger', 'active');
                productCardButton.classList.add('btn-primary');
            }
            const cartItemCard = document.querySelector(`#cart-items .cart-card[data-product-id="${productId}"]`);
            if (cartItemCard) {
                cartItemCard.remove();
            }
        } else {
            const cartItem = cart.find(p => p.id === productId);
            if (cartItem) {
                cartItem.quantity = product.quantity;
            }
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        const qtyEl = document.getElementById(`itemQuantity${productId}`);
        const priceEl = document.getElementById(`itemPrice${productId}`);
        if (qtyEl) qtyEl.textContent = product.quantity;
        if (priceEl) priceEl.textContent = product.price * product.quantity;
        updateCartDropdown();
        if (isCartPage()) {
            renderCartItems();
            updateTotalPrice();
        }
    }
}

function saveCartAndFavorites() {
    const cart = products.filter(product => product.isInCart);
    const favorites = products.filter(product => product.isFavorite);
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function loadCartAndFavorites() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    products.forEach(product => {
        const cartProduct = cart.find(p => p.id === product.id);
        const favoriteProduct = favorites.find(p => p.id === product.id);
        if (cartProduct) {
            product.isInCart = true;
            product.quantity = cartProduct.quantity;
        } else {
            product.isInCart = false;
            product.quantity = 0;
        }
        product.isFavorite = !!favoriteProduct;
    });
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) {
        return;
    }
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    cartItemsContainer.innerHTML = '';
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center;">Your cart is empty.</p>';
        updateTotalPrice();
        return;
    }
    const cartItemsHtml = cartItems.map(item => `
        <div class="cart-col mb-4">
            <div class="card cart-card" data-product-id="${item.id}">
                <img src="${item.image}" class="card-img-left" alt="${item.name}">
                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text">Category: ${item.category || ''}</p>
                    <p class="card-text">Price: $${item.price * item.quantity}</p>
                    <div class="qty-controls">
                        <button class="btn btn-sm btn-outline-secondary" onclick="decreaseQuantity(${item.id})">-</button>
                        <span id="itemQuantity${item.id}" class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="increaseQuantity(${item.id})">+</button>
                        <button class="btn btn-danger ml-5" onclick="removeFromCart(${item.id})">Remove from Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    cartItemsContainer.innerHTML = cartItemsHtml;

    updateTotalPrice();
}

function renderFavoriteItems() {
    const favoriteItemsContainer = document.getElementById('favorite-items');
    if (!favoriteItemsContainer) {
        return;
    }
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favoriteItemsContainer.innerHTML = '';
    if (favorites.length === 0) {
        favoriteItemsContainer.innerHTML = '<p class="text-center">You have no favorite items.</p>';
        return;
    }
    const favoriteItemsHtml = favorites.map(item => `
        <div class="card card_fav" data-product-id="${item.id}">
            <img src="${item.image}" class="card-img-top" alt="${item.name}">
            <div class="card-body">
                <h5 class="card-title">${item.name}</h5>
                <p class="card-text">Category: ${item.category || ''}</p>
                <i class="fas fa-heart ${item.isFavorite ? 'active' : ''}" onclick="toggleFavorite(${item.id})"></i>
            </div>
        </div>
    `).join('');
    favoriteItemsContainer.innerHTML = favoriteItemsHtml;
}

function updateTotalPrice() {
    const totalPriceEl = document.getElementById('totalPrice');
    if (!totalPriceEl) {
        return;
    }
    const totalPrice = products
        .filter(product => product.isInCart)
        .reduce((total, product) => total + product.price * product.quantity, 0);
    totalPriceEl.textContent = totalPrice.toFixed(2);
}

function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.isInCart = false;
        product.quantity = 0;
        saveCartAndFavorites();
        renderCartItems();
        updateCartDropdown();
        updateTotalPrice();
        const leftover = document.querySelector(`#cart-items .cart-card[data-product-id="${productId}"]`);
        if (leftover) {
            leftover.remove();
        }
    }
}

function removeFavorite(productId) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const product = products.find(p => p.id === productId);

    if (product && product.isFavorite) {
        product.isFavorite = false;
        const index = favorites.findIndex(p => p.id === productId);
        if (index > -1) {
            favorites.splice(index, 1);
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
        const productCardHeart = document.querySelector(`.fa-heart[onclick="toggleFavorite(${productId})"]`);
        if (productCardHeart) {
            productCardHeart.classList.remove('active');
        }
        const favoriteItemCard = document.querySelector(`#favorite-items .card_fav[data-product-id="${productId}"]`);
        if (favoriteItemCard) {
            favoriteItemCard.remove();
        }
        renderFavoriteItems();
    }
}

function initCartUI() {
    updateCartDropdown();
    updateCartCount();
    if (isCartPage()) {
        renderCartItems();
        renderFavoriteItems();
    }
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (cartIcon) {
        cartIcon.addEventListener('click', function (event) {
            event.preventDefault();
            toggleCartDropdown();
        });
    }
}
