// Toggle cart count on click of shopping cart button
document.querySelector('.btn-shopping-cart').addEventListener('click', function () {
    let cartCount = document.getElementById('cart-count');
    let currentCount = parseInt(cartCount.innerText);
    cartCount.innerText = currentCount + 1;
});

// Sample Product Data for "Produk Terlaris" Section
const products = [
    { name: "Mainan Edukatif", image: "https://via.placeholder.com/150", price: "Rp 100.000" },
    { name: "Mobil Remote Control", image: "https://via.placeholder.com/150", price: "Rp 200.000" },
    { name: "Puzzle Kayu", image: "https://via.placeholder.com/150", price: "Rp 50.000" },
    { name: "Robot Pintar", image: "https://via.placeholder.com/150", price: "Rp 350.000" }
];

// Function to load products into the "Produk Terlaris" section
function loadProducts() {
    const productContainer = document.getElementById('product-container');
    products.forEach(product => {
        let productCard = document.createElement('div');
        productCard.classList.add('col-md-3');
        productCard.innerHTML = `
            <div class="card shadow-sm">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.price}</p>
                    <button class="btn btn-primary w-100">Tambah ke Keranjang</button>
                </div>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// Menambahkan produk ke keranjang
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function () {
        // Mengambil elemen dengan ID cart-count
        let cartCount = document.getElementById('cart-count');
        // Menghitung jumlah item di keranjang
        let currentCount = parseInt(cartCount.innerText);
        // Menambah jumlah item di keranjang
        cartCount.innerText = currentCount + 1;

        // Opsional: Tambahkan efek atau animasi
        alert("Produk berhasil ditambahkan ke keranjang!");
    });
});


// Load products when page is ready
document.addEventListener('DOMContentLoaded', loadProducts);
