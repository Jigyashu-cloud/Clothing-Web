const products = {
    home: [
        { id: 1, name: 'T-Shirt', price: 20, img: 'data:image/jpeg;base64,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', category: 'men' },
        { id: 2, name: 'Dress', price: 30, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgNZyoGOzsW11a3FuNIItijb8SXhVZwhKXmQ&s', category: 'women' },
        { id: 3, name: 'Jeans', price: 40, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNqraXmFSjEBarpa9-JFt0FstLjucJno7BXw&s', category: 'boys' },
        { id: 4, name: 'Skirt', price: 25, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzF1JFuxiw25Y9y1mJvSrJX_hPD3dExY978Q&s', category: 'girls' }
    ],
    men: [
        { id: 1, name: 'T-Shirt', price: 20, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxb2WhpsKi3uYEhLDZykx4D2GoZr3FgRqtkg&s' },
        { id: 5, name: 'Jacket', price: 50, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvPH86S8M7QCnMN-blNK8JtQ6C49SZv2faBg&s' }
    ],
    women: [
        { id: 2, name: 'Kurtis', price: 30, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhsQDAYGzY5-7UvIxZvcCgM1w2nkB7xRjA3A&s' },
        { id: 6, name: 'Saree', price: 35, img: 'https://i.etsystatic.com/11949436/r/il/665ee0/5119674444/il_570xN.5119674444_78y9.jpg' }
    ],
    boys: [
        { id: 3, name: 'Jeans', price: 40, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-4b-_meHykNcmMbVFtumccCJxZGZNQfE1_Q&s' },
        { id: 7, name: 'Shirt', price: 22, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjg9uq9VXcUC0e_yEIAvpKC8r1P1gQDRe1vA&s' }
    ],
    girls: [
        { id: 4, name: 'Skirt', price: 25, img: 'https://cdn.shopify.com/s/files/1/0572/5555/9212/files/GLC0725S021_3_039b8555-7e2e-487c-a0c7-32129504d0f8.jpg?v=1757329673' },
        { id: 8, name: 'Top', price: 18, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP2GeyhtA6yaV5QcnJB6TFIZbGrlJXVVTEXA&s' }
    ]
};

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];

// Load Products
function loadProducts(category) {
    const container = document.getElementById(`${category}-products`);
    container.innerHTML = '';
    products[category].forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
            <button onclick="addToWishlist(${product.id})">Add to Wishlist</button>
        `;
        container.appendChild(div);
    });
}

// Show Section
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById(section).style.display = 'block';
    if (section !== 'track') loadProducts(section);
}

// Cart Functions
function addToCart(id) {
    const product = Object.values(products).flat().find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    updateCart();
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    cart.forEach(item => {
        container.innerHTML += `<div class="cart-item"><span>${item.name} x${item.qty}</span><span>$${item.price * item.qty}</span></div>`;
    });
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

// Wishlist Functions
function addToWishlist(id) {
    const product = Object.values(products).flat().find(p => p.id === id);
    if (!wishlist.find(item => item.id === id)) wishlist.push(product);
    updateWishlist();
}

function updateWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    document.getElementById('wishlist-count').textContent = wishlist.length;
}

function showWishlist() {
    alert('Wishlist: ' + wishlist.map(item => item.name).join(', '));
}

// Login/Signup
function showLoginModal() {
    document.getElementById('login-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('login-modal').style.display = 'none';
}

document.getElementById('auth-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) alert('Logged in!');
    else alert('Invalid credentials');
    closeModal();
});

function signup() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (!users.find(u => u.email === email)) {
        users.push({ email, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Signed up!');
    } else alert('User exists');
    closeModal();
}

// Track Order
function trackOrder() {
    const id = document.getElementById('order-id').value;
    const result = document.getElementById('track-result');
    if (id === '12345') result.innerHTML = 'Order is shipped!';
    else result.innerHTML = 'Order not found.';
}

// Checkout and Generate Bill
function checkout() {
    const bill = document.getElementById('bill');
    bill.style.display = 'block';
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    bill.innerHTML = `
        <h4>Bill</h4>
        ${cart.map(item => `<p>${item.name} x${item.qty} - $${item.price * item.qty}</p>`).join('')}
        <p><strong>Total: $${total}</strong></p>
    `;
}

// Initialize
showSection('home');
updateCart();
updateWishlist();