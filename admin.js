document.addEventListener('DOMContentLoaded', () => {
    // Check login state
    const isLoggedIn = sessionStorage.getItem('admin_logged') === 'true';

    const loginSection = document.getElementById('loginSection');
    const dashboardSection = document.getElementById('dashboardSection');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginForm = document.getElementById('loginForm');
    const loginAlert = document.getElementById('loginAlert');

    // Switch views
    if (isLoggedIn) {
        showDashboard();
    } else {
        loginSection.classList.remove('hidden');
    }

    // Login Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === "USER 2003" && pass === "Abc@1234") {
            sessionStorage.setItem('admin_logged', 'true');
            showDashboard();
        } else {
            loginAlert.classList.remove('hidden');
        }
    });

    // Logout Logic
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('admin_logged');
        window.location.reload();
    });

    function showDashboard() {
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        logoutBtn.classList.remove('hidden');
        initDashboard();
    }

    function initDashboard() {
        let products = getProducts();

        // Settings form
        const settingsForm = document.getElementById('settingsForm');
        document.getElementById('whatsappNumber').value = getWhatsAppNumber();

        settingsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const num = document.getElementById('whatsappNumber').value;
            saveWhatsAppNumber(num);
            alert('Settings saved successfully!');
        });

        // Add Product form
        const productForm = document.getElementById('productForm');
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newProduct = {
                id: Date.now(),
                name: document.getElementById('productName').value,
                category: document.getElementById('productCategory').value,
                price: document.getElementById('productPrice').value,
                image: document.getElementById('productImage').value,
                description: document.getElementById('productDescription').value
            };

            products.push(newProduct);
            saveProducts(products);
            renderTable();
            productForm.reset();
            alert('Product added successfully!');
        });

        // Delete Product logic
        window.deleteProduct = function (id) {
            if (confirm('Are you confirm you want to remove this product?')) {
                products = products.filter(p => p.id !== id);
                saveProducts(products);
                renderTable();
            }
        };

        function renderTable() {
            const tbody = document.getElementById('adminProductTable');
            tbody.innerHTML = '';

            if (products.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No products available.</td></tr>';
                return;
            }

            products.forEach(p => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><img src="${p.image}" alt="${p.name}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;"></td>
                    <td>${p.name}</td>
                    <td>${p.category}</td>
                    <td>LKR ${Number(p.price).toLocaleString()}</td>
                    <td>
                        <button class="btn btn-danger" style="padding:0.4rem 0.8rem; width:auto;" onclick="deleteProduct(${p.id})">Remove</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        renderTable();
    }
});
