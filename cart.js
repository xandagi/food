/**
 * LuxeEats 2026 Food Ordering System
 */

class CartManager {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('luxe-cart')) || [];
        this.deliveryFee = 5.00;
        this.taxRate = 0.08;
        this.init();
    }

    init() {
        this.updateUI();
        this.setupEventListeners();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.saveCart();
        this.showToast(`${product.name} added to cart!`);
    }

    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
    }

    updateQuantity(id, change) {
        const item = this.items.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeItem(id);
            } else {
                this.saveCart();
            }
        }
    }

    saveCart() {
        localStorage.setItem('luxe-cart', JSON.stringify(this.items));
        this.updateUI();
    }

    get subtotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    get tax() {
        return this.subtotal * this.taxRate;
    }

    get total() {
        return this.subtotal + this.tax + (this.items.length > 0 ? this.deliveryFee : 0);
    }

    updateUI() {
        const cartCount = document.querySelectorAll('.cart-count');
        const cartItemsList = document.getElementById('cart-items-list');
        const subtotalEl = document.getElementById('subtotal');
        const totalEl = document.getElementById('total-amount');

        cartCount.forEach(el => el.innerText = this.items.reduce((a, b) => a + b.quantity, 0));

        if (cartItemsList) {
            cartItemsList.innerHTML = this.items.map(item => `
                <div class="flex items-center justify-between mb-4 glass-effect p-3 rounded-xl border border-white/10">
                    <div class="flex items-center gap-3">
                        <img src="${item.image}" class="w-12 h-12 rounded-lg object-cover" alt="${item.name}">
                        <div>
                            <h4 class="font-medium text-sm">${item.name}</h4>
                            <p class="text-xs opacity-60">$${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="cart.updateQuantity(${item.id}, -1)" class="w-6 h-6 rounded-full bg-white/10 hover:bg-primary transition-all">-</button>
                        <span class="text-xs font-bold">${item.quantity}</span>
                        <button onclick="cart.updateQuantity(${item.id}, 1)" class="w-6 h-6 rounded-full bg-white/10 hover:bg-primary transition-all">+</button>
                    </div>
                </div>
            `).join('');
        }

        if (subtotalEl) subtotalEl.innerText = `$${this.subtotal.toFixed(2)}`;
        if (totalEl) totalEl.innerText = `$${this.total.toFixed(2)}`;
    }

    setupEventListeners() {
        // Global Add To Cart delegation
        document.body.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart-btn')) {
                const btn = e.target.closest('.add-to-cart-btn');
                const product = {
                    id: parseInt(btn.dataset.id),
                    name: btn.dataset.name,
                    price: parseFloat(btn.dataset.price),
                    image: btn.dataset.image
                };
                this.addItem(product);
            }
        });
    }

    showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-8 right-8 bg-primary text-white px-6 py-3 rounded-2xl shadow-2xl z-[100] animate-bounce';
        toast.innerText = msg;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.cart = new CartManager();
});
