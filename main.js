document.addEventListener('DOMContentLoaded', () => {
    const products = getProducts();
    const whatsapp = getWhatsAppNumber();

    const categoryContainer = document.getElementById('categoryContainer');
    const productGrid = document.getElementById('productGrid');

    // Get unique categories
    const categories = ["All", ...new Set(products.map(p => p.category))];
    let currentCategory = "All";

    // Render Categories
    function renderCategories() {
        categoryContainer.innerHTML = '';
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `cat-btn ${cat === currentCategory ? 'active' : ''}`;
            btn.textContent = cat;
            btn.addEventListener('click', () => {
                currentCategory = cat;
                renderCategories();
                renderProducts();
            });
            categoryContainer.appendChild(btn);
        });
    }

    // Render Products
    function renderProducts() {
        productGrid.innerHTML = '';

        const filtered = currentCategory === "All"
            ? products
            : products.filter(p => p.category === currentCategory);

        if (filtered.length === 0) {
            productGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">No products found in this category.</p>';
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            // Format message for WhatsApp
            const message = `Hello, I would like to order: ${product.name} - LKR ${product.price}. ID: ${product.id}`;
            const whatsappLink = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">LKR ${Number(product.price).toLocaleString()}</div>
                    ${product.description ? `<p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1rem; line-height: 1.4;">${product.description}</p>` : ''}
                    <a href="${whatsappLink}" target="_blank" class="btn">Order via WhatsApp</a>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    renderCategories();
    renderProducts();
});
