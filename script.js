// 商品数据
const products = [
    {
        id: 1,
        name: '时尚连衣裙',
        price: 299,
        category: 'fashion',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop'
    },
    {
        id: 2,
        name: '休闲运动鞋',
        price: 458,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    },
    {
        id: 3,
        name: '无线蓝牙耳机',
        price: 599,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
        id: 4,
        name: '简约双肩包',
        price: 189,
        category: 'fashion',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
    },
    {
        id: 5,
        name: '智能手表',
        price: 1299,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
    },
    {
        id: 6,
        name: '北欧风台灯',
        price: 268,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'
    },
    {
        id: 7,
        name: '瑜伽垫套装',
        price: 158,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
    },
    {
        id: 8,
        name: '棉麻沙发套',
        price: 328,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'
    },
    {
        id: 9,
        name: '机械键盘',
        price: 679,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
    },
    {
        id: 10,
        name: '牛仔夹克',
        price: 399,
        category: 'fashion',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
    },
    {
        id: 11,
        name: '跑步运动鞋',
        price: 528,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop'
    },
    {
        id: 12,
        name: '香薰蜡烛',
        price: 88,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop'
    }
];

// 购物车数据
let cart = [];
let filteredProducts = [...products];
let currentUser = null; // 当前登录用户

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
    checkLoginStatus();
    setupAuthForms();
});

// 功能1: 商品展示
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">¥${product.price}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    加入购物车
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function getCategoryName(category) {
    const categoryMap = {
        'fashion': '时尚服饰',
        'electronics': '电子产品',
        'home': '家居用品',
        'sports': '运动装备'
    };
    return categoryMap[category] || category;
}

// 功能2: 购物车管理
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showNotification('商品已加入购物车！');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    // 更新购物车数量
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // 更新购物车总价
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `¥${total}`;
    
    // 更新购物车列表
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">购物车是空的</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">¥${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">删除</button>
                </div>
            </div>
        `).join('');
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function checkout() {
    if (cart.length === 0) {
        showNotification('购物车是空的！', 'error');
        return;
    }
    
    // 检查是否登录
    if (!currentUser) {
        showNotification('请先登录再进行结算', 'error');
        toggleCart();
        setTimeout(() => showLoginModal(), 500);
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`订单总额：¥${total}，感谢您的购买！`, 'success');
    cart = [];
    updateCartUI();
    toggleCart();
}

// 功能3: 搜索和筛选
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
        
        let matchesPrice = true;
        if (priceFilter === 'low') {
            matchesPrice = product.price < 200;
        } else if (priceFilter === 'mid') {
            matchesPrice = product.price >= 200 && product.price <= 500;
        } else if (priceFilter === 'high') {
            matchesPrice = product.price > 500;
        }
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    renderProducts(filteredProducts);
}

function filterProducts() {
    searchProducts();
}

// 通知功能
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)' : 
                     type === 'error' ? 'linear-gradient(135deg, #ec4899 0%, #f59e0b 100%)' :
                     'linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(147, 51, 234, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== 登录功能 ====================

// 检查登录状态
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
}

// 更新用户界面
function updateUserUI() {
    const userSection = document.getElementById('userSection');
    if (currentUser) {
        userSection.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${currentUser.username.charAt(0).toUpperCase()}</div>
                <span class="user-name">${currentUser.username}</span>
                <button class="logout-btn" onclick="logout()">退出</button>
            </div>
        `;
    } else {
        userSection.innerHTML = `
            <button class="login-btn" onclick="showLoginModal()">登录</button>
        `;
    }
}

// 显示登录模态框
function showLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginTitle').textContent = '用户登录';
}

// 关闭登录模态框
function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
    // 清空表单
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

// 切换到注册表单
function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('loginTitle').textContent = '用户注册';
}

// 切换到登录表单
function switchToLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('loginTitle').textContent = '用户登录';
}

// 设置表单事件
function setupAuthForms() {
    // 登录表单提交
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });

    // 注册表单提交
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        handleRegister();
    });

    // 点击模态框外部关闭
    document.getElementById('loginModal').addEventListener('click', (e) => {
        if (e.target.id === 'loginModal') {
            closeLoginModal();
        }
    });
}

// 处理登录
function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showNotification('请填写完整信息', 'error');
        return;
    }

    // 从localStorage获取用户数据
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = { username: user.username, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserUI();
        closeLoginModal();
        showNotification(`欢迎回来，${username}！`, 'success');
    } else {
        showNotification('用户名或密码错误', 'error');
    }
}

// 处理注册
function handleRegister() {
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // 验证输入
    if (!username || !email || !password || !confirmPassword) {
        showNotification('请填写完整信息', 'error');
        return;
    }

    if (username.length < 3) {
        showNotification('用户名至少3个字符', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('密码至少6个字符', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('两次密码不一致', 'error');
        return;
    }

    // 检查用户是否已存在
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.username === username)) {
        showNotification('用户名已存在', 'error');
        return;
    }

    // 保存新用户
    users.push({ username, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    // 自动登录
    currentUser = { username, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserUI();
    closeLoginModal();
    showNotification(`注册成功，欢迎${username}！`, 'success');
}

// 退出登录
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showNotification('已退出登录', 'success');
}

