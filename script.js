// قاعدة بيانات المنتجات (محاكاة لبيانات السيرفر)
const products = [
    { id: 1, name: "منتج رقم 1", price: 150 },
    { id: 2, name: "منتج رقم 2", price: 250 },
    { id: 3, name: "منتج رقم 3", price: 350 },
    { id: 4, name: "منتج رقم 4", price: 450 }
];

// مصفوفة سلة المشتريات
let cart = [];

// توليد المنتجات في الصفحة تلقائياً
function displayProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    products.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <div class="product-img"></div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price} ريال</p>
                <button class="add-btn" onclick="addToCart(${product.id})">إضافة للسلة</button>
            </div>
        `;
    });
}

// فتح وإغلاق السلة
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
}

// إضافة منتج إلى السلة
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartDOM();
}

// تحديث واجهة السلة والبيانات
function updateCartDOM() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <small>${item.price} ريال × ${item.quantity}</small>
                </div>
                <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:red; cursor:pointer;">حذف</button>
            </div>
        `;
    });

    cartCount.innerText = count;
    cartTotal.innerText = total;
}

// حذف منتج من السلة
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartDOM();
}

// إجراءات إتمام الشراء
function checkout() {
    if (cart.length === 0) {
        alert("السلة فارغة حالياً.");
        return;
    }
    alert("تم تسجيل طلبك بنجاح! شكراً للتسوق.");
    cart = [];
    updateCartDOM();
    toggleCart();
}

// تشغيل الدالة عند تحميل الصفحة
window.onload = displayProducts
