// --- DOM Elements ---
const productForm = document.getElementById('productForm');
const formTitle = document.getElementById('form-title');
const productIdInput = document.getElementById('productId');
const productNameInput = document.getElementById('productName');
const productQuantityInput = document.getElementById('productQuantity');
const productPriceInput = document.getElementById('productPrice');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const inventoryTableBody = document.getElementById('inventoryTableBody');

// --- "Database" ---
let inventory = [];
let editId = null;

// --- Functions ---

// Render the inventory table
function renderTable(items) {
    inventoryTableBody.innerHTML = '';
    if (items.length === 0) {
        inventoryTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No products in inventory.</td></tr>';
        return;
    }
    items.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.quantity}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>
                <button class="action-btn edit-btn" data-id="${product.id}">Edit</button>
                <button class="action-btn delete-btn" data-id="${product.id}">Delete</button>
            </td>
        `;
        inventoryTableBody.appendChild(row);
    });
}

// Handle form submission (for both adding and updating)
function handleSave(event) {
    event.preventDefault();
    const name = productNameInput.value;
    const quantity = parseInt(productQuantityInput.value);
    const price = parseFloat(productPriceInput.value);

    if (editId) {
        // Update existing product
        const product = inventory.find(p => p.id === editId);
        product.name = name;
        product.quantity = quantity;
        product.price = price;
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            name,
            quantity,
            price
        };
        inventory.push(newProduct);
    }
    
    resetForm();
    saveToLocalStorage();
    renderTable(inventory);
}

// Handle clicks on Edit and Delete buttons
function handleTableClick(event) {
    const target = event.target;
    const id = parseInt(target.dataset.id);

    if (target.classList.contains('delete-btn')) {
        if (confirm('Are you sure you want to delete this product?')) {
            inventory = inventory.filter(p => p.id !== id);
            saveToLocalStorage();
            renderTable(inventory);
        }
    } else if (target.classList.contains('edit-btn')) {
        const product = inventory.find(p => p.id === id);
        productIdInput.value = product.id;
        productNameInput.value = product.name;
        productQuantityInput.value = product.quantity;
        productPriceInput.value = product.price;
        editId = id;
        
        formTitle.textContent = 'Edit Product';
        saveBtn.textContent = 'Update Product';
        saveBtn.style.backgroundColor = '#28a745'; // Green for update
        cancelBtn.style.display = 'inline-block';
    }
}

// Reset the form and edit state
function resetForm() {
    productForm.reset();
    editId = null;
    formTitle.textContent = 'Add New Product';
    saveBtn.textContent = 'Add Product';
    saveBtn.style.backgroundColor = '#007bff';
    cancelBtn.style.display = 'none';
}

// Handle search input
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredInventory = inventory.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.id.toString().includes(searchTerm)
    );
    renderTable(filteredInventory);
}

// --- Local Storage Persistence ---
function saveToLocalStorage() {
    localStorage.setItem('inventory', JSON.stringify(inventory));
}

function loadFromLocalStorage() {
    const storedInventory = localStorage.getItem('inventory');
    if (storedInventory) {
        inventory = JSON.parse(storedInventory);
    } else {
        // Default data for first-time users
        inventory = [
            { id: 1678886400001, name: 'Laptop Pro', quantity: 25, price: 1200.00 },
            { id: 1678886400002, name: 'Wireless Mouse', quantity: 150, price: 25.50 },
            { id: 1678886400003, name: 'Mechanical Keyboard', quantity: 75, price: 89.99 }
        ];
    }
    renderTable(inventory);
}

// --- Event Listeners ---
productForm.addEventListener('submit', handleSave);
inventoryTableBody.addEventListener('click', handleTableClick);
searchInput.addEventListener('input', handleSearch);
cancelBtn.addEventListener('click', resetForm);

// --- Initial Load ---
loadFromLocalStorage();