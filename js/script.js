class Product {
    constructor(id, name, price, category, genre, image) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.genre = genre;
        this.image = image;
        this.isFavorite = false;
        this.isInCart = false;
        this.quantity = 1;
    }
}

const products = [
    new Product(1, 'RoboPet AI Dog', 1200, 'Companion Robots', 'robot', 'img/robot/img1.jpeg'),
    new Product(2, 'DuoArm Desktop Bot', 3500, 'Industrial Arms', 'robot', 'img/robot/img2.jpeg'),
    new Product(3, 'Atlas Scout Drone', 950, 'Exploration Bots', 'robot', 'img/robot/img3.jpeg'),
    new Product(4, 'NeoGuard Security Bot', 2200, 'Surveillance Robots', 'robot', 'img/robot/img4.jpeg'),
    new Product(5, 'Quantum Assistant Bot', 1800, 'Service Robots', 'robot', 'img/robot/img5.jpeg'),
    new Product(6, 'Titan Loader Robot', 4500, 'Industrial Arms', 'robot', 'img/robot/img6.jpeg'),
    new Product(7, 'Pixel Mini Droid', 650, 'Companion Robots', 'robot', 'img/robot/img7.jpeg'),
    new Product(8, 'Volt Combat Unit', 5200, 'Defense Robots', 'robot', 'img/robot/img8.jpeg'),
    new Product(9, 'Nova Medical Bot', 3800, 'Medical Robots', 'robot', 'img/robot/img9.jpeg'),
];

function renderProducts(productList) {
    const productsRow = document.getElementById('products-row');
    if (!productsRow) {
        return;
    }

    productsRow.innerHTML = '';

    productList.forEach(product => {
        const productCard =
            `<div class="product-col mb-4">
                 <div class="card">
                     <img src="${product.image}" class="card-img-top" alt="${product.name}">
                     <div class="card-body">
                         <h5 class="card-title">${product.name}</h5>
                         <p class="card-text">Price: $${product.price}</p>
                         <p class="card-text">Category: ${product.category}</p>
                          <div class="action-container">
                             <i class="fas fa-heart ${product.isFavorite ? 'active' : ''}" onclick="toggleFavorite(${product.id})"></i>
                             <button class="btn ${product.isInCart ? 'btn-outline-danger' : 'btn-primary'} ${product.isInCart ? 'active' : ''}" onclick="toggleCart(${product.id})">
                                 ${product.isInCart ? 'Remove from Cart' : 'Add to Cart'}
                             </button>
                         </div>
                     </div>
                 </div>
             </div>`;
        productsRow.insertAdjacentHTML('beforeend', productCard);
    });
}

function searchProducts() {
    const searchTypeEl = document.getElementById('searchType');
    const searchBoxEl = document.getElementById('searchBox');
    if (!searchTypeEl || !searchBoxEl) {
        return;
    }

    const searchType = searchTypeEl.value;
    const searchText = searchBoxEl.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        if (searchType === 'name') {
            return product.name.toLowerCase().includes(searchText);
        } else if (searchType === 'category') {
            return product.category.toLowerCase().includes(searchText);
        }
        return false;
    });

    renderProducts(filteredProducts);
}

function redirectTo(url) {
    window.location.href = url;
}

function isCartPage() {
    return window.location.pathname.toLowerCase().includes('cartsproducts.html')
        || window.location.pathname.toLowerCase().includes('cart.html');
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof initUserNav === 'function') {
        initUserNav();
    }
    if (typeof loadCartAndFavorites === 'function') {
        loadCartAndFavorites();
    }

    const productsRow = document.getElementById('products-row');
    if (productsRow) {
        renderProducts(products);
    }

    if (typeof initCartUI === 'function') {
        initCartUI();
    }
});
