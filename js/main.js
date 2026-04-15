/* ============================================
   PRINTFORGE — MAIN JAVASCRIPT
   ============================================ */

// ============================================
// DATA - Products Database
// ============================================

const PRODUCTS = {
  shop: [
    {
      id: 'pla-white',
      title: 'PLA Filament - Pure White',
      category: 'filaments',
      price: 24.99,
      oldPrice: 29.99,
      badge: 'sale',
      icon: 'box'
    },
    {
      id: 'pla-black',
      title: 'PLA Filament - Carbon Black',
      category: 'filaments',
      price: 24.99,
      icon: 'box'
    },
    {
      id: 'pla-silk-gold',
      title: 'PLA Silk - Gold Metallic',
      category: 'filaments',
      price: 34.99,
      badge: 'new',
      icon: 'sparkles'
    },
    {
      id: 'petg-transparent',
      title: 'PETG - Crystal Clear',
      category: 'filaments',
      price: 29.99,
      icon: 'droplet'
    },
    {
      id: 'abs-orange',
      title: 'ABS Filament - Vivid Orange',
      category: 'filaments',
      price: 27.99,
      icon: 'box'
    },
    {
      id: 'resin-standard',
      title: 'UV Resin - Standard Gray',
      category: 'resins',
      price: 45.99,
      icon: 'beaker'
    },
    {
      id: 'resin-flexible',
      title: 'Flexible UV Resin',
      category: 'resins',
      price: 59.99,
      badge: 'new',
      icon: 'waves'
    },
    {
      id: 'nozzle-brass',
      title: 'Brass Nozzle 0.4mm',
      category: 'accessories',
      price: 8.99,
      icon: 'crosshair'
    },
    {
      id: 'bed-glass',
      title: 'Glass Build Plate 220x220',
      category: 'accessories',
      price: 32.99,
      icon: 'layers'
    },
    {
      id: 'filament-spool',
      title: 'Spool Holder Universal',
      category: 'accessories',
      price: 19.99,
      icon: 'cable'
    },
    {
      id: 'printer-entry',
      title: 'Ender 3 V2 Neo',
      category: 'printers',
      price: 249.99,
      oldPrice: 299.99,
      badge: 'sale',
      icon: 'printer'
    },
    {
      id: 'printer-pro',
      title: 'Bambu Lab X1 Carbon',
      category: 'printers',
      price: 1299.99,
      badge: 'new',
      icon: 'printer'
    }
  ],
  tools: [
    {
      id: 'tool-caliper',
      title: 'Digital Caliper 150mm',
      category: 'calibration',
      price: 18.99,
      icon: 'ruler'
    },
    {
      id: 'tool-spatula',
      title: 'Print Removal Spatula',
      category: 'maintenance',
      price: 12.99,
      icon: 'scissors'
    },
    {
      id: 'tool-brush',
      title: 'Cleaning Brush Set',
      category: 'maintenance',
      price: 9.99,
      icon: 'brush'
    },
    {
      id: 'tool-loctite',
      title: 'Threadlocker Blue 10ml',
      category: 'maintenance',
      price: 8.99,
      icon: 'droplet'
    },
    {
      id: 'tool-hex-set',
      title: 'Hex Key Set Metric',
      category: 'maintenance',
      price: 15.99,
      icon: 'wrench'
    },
    {
      id: 'tool-bed-level',
      title: 'Auto Bed Leveling Sensor',
      category: 'upgrades',
      price: 39.99,
      badge: 'new',
      icon: 'target'
    },
    {
      id: 'tool-silent-board',
      title: 'Silent Motherboard TMC2209',
      category: 'upgrades',
      price: 69.99,
      icon: 'cpu'
    },
    {
      id: 'tool-hotend',
      title: 'All-Metal Hotend Kit',
      category: 'upgrades',
      price: 45.99,
      icon: 'flame'
    },
    {
      id: 'tool-gloves',
      title: 'Heat Resistant Gloves',
      category: 'safety',
      price: 14.99,
      icon: 'hand'
    },
    {
      id: 'tool-fume',
      title: 'Filament Fume Extractor',
      category: 'safety',
      price: 49.99,
      icon: 'wind'
    },
    {
      id: 'tool-first-aid',
      title: 'First Aid Kit',
      category: 'safety',
      price: 24.99,
      icon: 'heart'
    },
    {
      id: 'tool-selector',
      title: 'PLA/PETG/ABS Selector',
      category: 'calibration',
      price: 0,
      badge: 'free',
      icon: 'check-circle'
    }
  ],
  parts: [
    {
      id: 'part-nozzle',
      title: 'Brass Nozzle 0.4mm',
      price: 8.99,
      compatibility: ['Ender 3', 'Prusa i3', 'CR-10'],
      icon: 'crosshair'
    },
    {
      id: 'part-thermistor',
      title: 'Thermistor NTC 100k',
      price: 5.99,
      compatibility: ['Universal'],
      icon: 'thermometer'
    },
    {
      id: 'part-fan-4010',
      title: 'Cooling Fan 40x40x10',
      price: 6.99,
      compatibility: ['Ender 3', 'Ender 5', 'CR-10'],
      icon: 'fan'
    },
    {
      id: 'part-fan-5015',
      title: 'Part Cooling Fan 50x15',
      price: 9.99,
      compatibility: ['Prusa i3', 'Voron'],
      icon: 'fan'
    },
    {
      id: 'part-belt',
      title: 'GT2 Timing Belt 6mm',
      price: 7.99,
      compatibility: ['Ender 3', 'Prusa i3'],
      icon: 'git-branch'
    },
    {
      id: 'part-pulley',
      title: 'GT2 Pulley 20T Bore 5mm',
      price: 4.99,
      compatibility: ['Ender 3', 'CR-10'],
      icon: 'circle'
    },
    {
      id: 'part-bed-mat',
      title: 'Build Plate Spring Steel',
      price: 19.99,
      compatibility: ['Ender 3 Pro', 'Ender 3 V2'],
      icon: 'layers'
    },
    {
      id: 'part-rollers',
      title: 'Polycarbonate Rollers Set',
      price: 24.99,
      compatibility: ['Prusa i3 MK3S+'],
      icon: 'move-horizontal'
    },
    {
      id: 'part-display',
      title: 'LCD Display 12864',
      price: 29.99,
      compatibility: ['Ender 3 Pro', 'CR-10'],
      icon: 'monitor'
    },
    {
      id: 'part-motor',
      title: 'NEMA 17 Stepper Motor',
      price: 14.99,
      compatibility: ['Universal'],
      icon: 'zap'
    },
    {
      id: 'part-pcb',
      title: 'Mainboard Ender 3 V4.2.2',
      price: 45.99,
      compatibility: ['Ender 3 V2', 'Ender 3 Pro'],
      icon: 'circuit-board'
    },
    {
      id: 'part-coupling',
      title: 'Coupling 5x5mm Flex',
      price: 3.99,
      compatibility: ['Ender 3', 'Prusa'],
      icon: 'link'
    }
  ]
};

// Design Library Data
const DESIGNS = [
  {
    id: 'dsgn-1',
    title: 'Articulated Dragon',
    category: 'artistic',
    price: 4.99,
    commercialPrice: 24.99,
    downloads: 2847,
    prints: 1923,
    suggestedWeight: 18,
    author: 'Mika Chen',
    authorAvatar: 'https://picsum.photos/40/40?random=author1',
    image: 'https://picsum.photos/400/250?random=design1',
    description: 'A beautifully articulated dragon figure with 24 joints. Perfect for cosplay props and collectibles.',
    trending: true
  },
  {
    id: 'dsgn-2',
    title: 'Phone Stand Pro',
    category: 'functional',
    price: 2.99,
    commercialPrice: 14.99,
    downloads: 5621,
    prints: 4102,
    suggestedWeight: 45,
    author: 'James Wu',
    authorAvatar: 'https://picsum.photos/40/40?random=author2',
    image: 'https://picsum.photos/400/250?random=design2',
    description: 'Adjustable phone stand with cable management. Prints without supports.',
    badge: 'popular'
  },
  {
    id: 'dsgn-3',
    title: 'Geometric Planter',
    category: 'home',
    price: 3.49,
    commercialPrice: 17.99,
    downloads: 1893,
    prints: 1204,
    suggestedWeight: 62,
    author: 'Sarah Green',
    authorAvatar: 'https://picsum.photos/40/40?random=author3',
    image: 'https://picsum.photos/400/250?random=design3',
    description: 'Modern geometric planter with drainage system. Multiple size options included.'
  },
  {
    id: 'dsgn-4',
    title: 'Mech Warrior Miniature',
    category: 'gaming',
    price: 5.99,
    commercialPrice: 29.99,
    downloads: 3421,
    prints: 2890,
    suggestedWeight: 28,
    author: 'Alex Storm',
    authorAvatar: 'https://picsum.photos/40/40?random=author4',
    image: 'https://picsum.photos/400/250?random=design4',
    description: 'High-detail mech warrior miniature. Perfect for tabletop gaming at 32mm scale.',
    trending: true
  },
  {
    id: 'dsgn-5',
    title: 'Cable Clip Organizer',
    category: 'functional',
    price: 1.99,
    commercialPrice: 9.99,
    downloads: 8934,
    prints: 7231,
    suggestedWeight: 5,
    author: 'Emma Lee',
    authorAvatar: 'https://picsum.photos/40/40?random=author5',
    image: 'https://picsum.photos/400/250?random=design5',
    description: 'Snap-fit cable clips. Pack of 10 different sizes for all your cable management needs.'
  },
  {
    id: 'dsgn-6',
    title: 'Vintage Ring Set',
    category: 'jewelry',
    price: 8.99,
    commercialPrice: 39.99,
    downloads: 1243,
    prints: 892,
    suggestedWeight: 8,
    author: 'Nina Rose',
    authorAvatar: 'https://picsum.photos/40/40?random=author6',
    image: 'https://picsum.photos/400/250?random=design6',
    description: 'Elegant vintage-inspired ring designs. Resin print optimized with smooth finish.',
    badge: 'new'
  },
  {
    id: 'dsgn-7',
    title: 'Raspberry Pi Case',
    category: 'functional',
    price: 3.99,
    commercialPrice: 19.99,
    downloads: 4521,
    prints: 3890,
    suggestedWeight: 35,
    author: 'David Kim',
    authorAvatar: 'https://picsum.photos/40/40?random=author7',
    image: 'https://picsum.photos/400/250?random=design7',
    description: 'Protective case for Raspberry Pi 4 with ventilation and mount options.'
  },
  {
    id: 'dsgn-8',
    title: 'Sculptural Lamp',
    category: 'artistic',
    price: 12.99,
    commercialPrice: 49.99,
    downloads: 892,
    prints: 445,
    suggestedWeight: 180,
    author: 'Luna Park',
    authorAvatar: 'https://picsum.photos/40/40?random=author8',
    image: 'https://picsum.photos/400/250?random=design8',
    description: 'Stunning sculptural lamp with integrated LED strip channel. Makes a real statement piece.'
  }
];

const DESIGNERS = [
  {
    id: 'dsgn-1',
    name: 'Mika Chen',
    avatar: 'https://picsum.photos/80/80?random=designer1',
    specialty: 'Artistic Sculptures',
    designs: 47,
    sales: 12400
  },
  {
    id: 'dsgn-2',
    name: 'James Wu',
    avatar: 'https://picsum.photos/80/80?random=designer2',
    specialty: 'Functional Parts',
    designs: 89,
    sales: 28300
  },
  {
    id: 'dsgn-3',
    name: 'Sarah Green',
    avatar: 'https://picsum.photos/80/80?random=designer3',
    specialty: 'Home & Decor',
    designs: 34,
    sales: 8900
  },
  {
    id: 'dsgn-4',
    name: 'Alex Storm',
    avatar: 'https://picsum.photos/80/80?random=designer4',
    specialty: 'Gaming Minis',
    designs: 156,
    sales: 45600
  }
];

// Blog Data
const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'The Complete Guide to 3D Printing Materials in 2024',
    category: 'tutorials',
    excerpt: 'From PLA to specialty composites, learn everything you need to know about choosing the right material for your projects.',
    content: 'Full article content would go here...',
    author: 'Alex Thompson',
    authorAvatar: 'https://picsum.photos/40/40?random=author1',
    date: 'March 12, 2024',
    readTime: '12 min read',
    image: 'https://picsum.photos/900/400?random=blog1',
    featured: true
  },
  {
    id: 'blog-2',
    title: 'How to Calibrate Your 3D Printer Like a Pro',
    category: 'maintenance',
    excerpt: 'Step-by-step guide to achieving perfect first layers and dimensional accuracy with your home 3D printer.',
    content: 'Full article content would go here...',
    author: 'Marcus Chen',
    authorAvatar: 'https://picsum.photos/40/40?random=author2',
    date: 'March 10, 2024',
    readTime: '8 min read',
    image: 'https://picsum.photos/900/400?random=blog2'
  },
  {
    id: 'blog-3',
    title: 'Designing for 3D Print: 10 Rules Every Maker Should Know',
    category: 'design',
    excerpt: 'Avoid common 3D design mistakes with these essential tips for creating print-ready models.',
    content: 'Full article content would go here...',
    author: 'Elena Rodriguez',
    authorAvatar: 'https://picsum.photos/40/40?random=author3',
    date: 'March 8, 2024',
    readTime: '10 min read',
    image: 'https://picsum.photos/900/400?random=blog3'
  },
  {
    id: 'blog-4',
    title: 'New Flexible Resin Technology Transforms Cosplay Props',
    category: 'news',
    excerpt: 'Latest innovations in flexible resins are opening new possibilities for wearable 3D printed art.',
    content: 'Full article content would go here...',
    author: 'Jordan Lee',
    authorAvatar: 'https://picsum.photos/40/40?random=author4',
    date: 'March 5, 2024',
    readTime: '6 min read',
    image: 'https://picsum.photos/900/400?random=blog4'
  },
  {
    id: 'blog-5',
    title: 'Troubleshooting Stringing and Oozing: A Visual Guide',
    category: 'tutorials',
    excerpt: 'Identify and fix common extrusion issues with our comprehensive visual troubleshooting guide.',
    content: 'Full article content would go here...',
    author: 'Alex Thompson',
    authorAvatar: 'https://picsum.photos/40/40?random=author1',
    date: 'March 3, 2024',
    readTime: '7 min read',
    image: 'https://picsum.photos/900/400?random=blog5'
  },
  {
    id: 'blog-6',
    title: 'Building a Custom Voron 2.4: My 6-Month Journey',
    category: 'tutorials',
    excerpt: 'One maker shares their experience building the ultimate home 3D printer from scratch.',
    content: 'Full article content would go here...',
    author: 'Mike Wilson',
    authorAvatar: 'https://picsum.photos/40/40?random=author5',
    date: 'Feb 28, 2024',
    readTime: '15 min read',
    image: 'https://picsum.photos/900/400?random=blog6'
  }
];

// ============================================
// STATE MANAGEMENT
// ============================================

const state = {
  cart: [],
  currentPage: 'home',
  wizardStep: 1,
  selectedFile: null,
  customPrint: {
    material: 'pla',
    quantity: 1,
    infill: 40,
    finishing: 'none',
    layerHeight: 0.2
  },
  user: JSON.parse(localStorage.getItem('printforge_user')) || null
};

// ============================================
// USER AUTHENTICATION
// ============================================

function initAuth() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');
  const loginModalClose = document.getElementById('loginModalClose');
  const registerModalClose = document.getElementById('registerModalClose');
  const switchToRegister = document.getElementById('switchToRegister');
  const switchToLogin = document.getElementById('switchToLogin');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const userBtn = document.getElementById('userBtn');
  const userDropdown = document.getElementById('userDropdown');

  if (!loginModal) return;

  // Open modals
  loginBtn?.addEventListener('click', () => {
    loginModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  registerBtn?.addEventListener('click', () => {
    registerModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  // Close modals
  loginModalClose?.addEventListener('click', () => {
    loginModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  registerModalClose?.addEventListener('click', () => {
    registerModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  loginModal?.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  registerModal?.addEventListener('click', (e) => {
    if (e.target === registerModal) {
      registerModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Switch between modals
  switchToRegister?.addEventListener('click', () => {
    loginModal.classList.remove('open');
    registerModal.classList.add('open');
  });

  switchToLogin?.addEventListener('click', () => {
    registerModal.classList.remove('open');
    loginModal.classList.add('open');
  });

  // Login form
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simulate login
    const user = {
      id: 'user_' + Date.now(),
      email: email,
      firstName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      lastName: '',
      avatar: 'https://picsum.photos/60/60?random=user'
    };

    loginUser(user);
    loginModal.classList.remove('open');
    document.body.style.overflow = '';
    showToast('Welcome back, ' + user.firstName + '!');
  });

  // Register form
  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (password !== confirmPassword) {
      showToast('Passwords do not match!', 'error');
      return;
    }

    const user = {
      id: 'user_' + Date.now(),
      email: email,
      firstName: firstName,
      lastName: lastName,
      avatar: 'https://picsum.photos/60/60?random=user'
    };

    loginUser(user);
    registerModal.classList.remove('open');
    document.body.style.overflow = '';
    showToast('Welcome to PrintForge, ' + user.firstName + '!');
  });

  // Logout
  logoutBtn?.addEventListener('click', () => {
    logoutUser();
    showToast('You have been signed out');
  });

  // User dropdown toggle
  userBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const dropdown = document.getElementById('accountDropdown');
    if (dropdown) {
      dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    const dropdown = document.getElementById('accountDropdown');
    if (dropdown) dropdown.style.display = 'none';
  });

  // Update UI based on auth state
  updateAuthUI();

  // Password visibility toggle
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i data-lucide="eye-off"></i>';
      } else {
        input.type = 'password';
        btn.innerHTML = '<i data-lucide="eye"></i>';
      }
      lucide.createIcons();
    });
  });
}

function loginUser(user) {
  state.user = user;
  localStorage.setItem('printforge_user', JSON.stringify(user));
  updateAuthUI();
  updateAccountUI();
}

function logoutUser() {
  state.user = null;
  localStorage.removeItem('printforge_user');
  updateAuthUI();
}

function updateAuthUI() {
  const userName = document.getElementById('userName');
  const userBtn = document.getElementById('userBtn');
  const dropdownContent = document.getElementById('dropdownContent');
  const accountDropdown = document.getElementById('accountDropdown');
  const userOnlyNavItems = document.querySelectorAll('.user-only');

  if (state.user) {
    // Logged in state
    if (userName) userName.textContent = state.user.firstName;
    if (userBtn) {
      userBtn.innerHTML = `
        <img src="${state.user.avatar}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
        <span id="userName">${state.user.firstName}</span>
      `;
    }
    if (dropdownContent) dropdownContent.style.display = 'none';
    if (accountDropdown) accountDropdown.style.display = 'none';

    // Show user-only nav items
    userOnlyNavItems.forEach(item => item.style.display = '');
  } else {
    // Logged out state
    if (userName) userName.textContent = 'Sign In';
    if (userBtn) {
      userBtn.innerHTML = `
        <i data-lucide="user"></i>
        <span id="userName">Sign In</span>
      `;
    }
    if (dropdownContent) dropdownContent.innerHTML = `
      <button class="dropdown-item" id="loginBtn">
        <i data-lucide="log-in"></i> Sign In
      </button>
      <button class="dropdown-item" id="registerBtn">
        <i data-lucide="user-plus"></i> Create Account
      </button>
    `;

    // Hide user-only nav items
    userOnlyNavItems.forEach(item => item.style.display = 'none');
  }

  lucide.createIcons();

  // Re-attach event listeners for dropdown items
  const newLoginBtn = document.getElementById('loginBtn');
  const newRegisterBtn = document.getElementById('registerBtn');

  newLoginBtn?.addEventListener('click', () => {
    document.getElementById('loginModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  newRegisterBtn?.addEventListener('click', () => {
    document.getElementById('registerModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

function updateAccountUI() {
  if (!state.user) return;

  const accountName = document.getElementById('accountName');
  const accountEmail = document.getElementById('accountEmail');
  const accountAvatar = document.getElementById('accountAvatar');
  const accountPageName = document.getElementById('accountPageName');
  const accountPageEmail = document.getElementById('accountPageEmail');
  const accountPageAvatar = document.getElementById('accountPageAvatar');

  if (accountName) accountName.textContent = state.user.firstName + ' ' + state.user.lastName;
  if (accountEmail) accountEmail.textContent = state.user.email;
  if (accountAvatar) accountAvatar.src = state.user.avatar;
  if (accountPageName) accountPageName.textContent = state.user.firstName + ' ' + state.user.lastName;
  if (accountPageEmail) accountPageEmail.textContent = state.user.email;
  if (accountPageAvatar) accountPageAvatar.src = state.user.avatar;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function generateOrderNumber() {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `PF-${year}-${num}`;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i data-lucide="x"></i>
    </button>
  `;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => toast.remove(), 4000);
}

// ============================================
// CART FUNCTIONS
// ============================================

function addToCart(product) {
  const existingItem = state.cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = state.cart.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
      return;
    }
  }
  updateCartUI();
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartUI() {
  // Update cart count
  const cartCount = document.getElementById('cartCount');
  const count = getCartCount();
  cartCount.textContent = count;
  cartCount.classList.toggle('show', count > 0);

  // Update cart items
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <i data-lucide="shopping-cart"></i>
        <p>Your cart is empty</p>
      </div>
    `;
  } else {
    cartItemsEl.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <i data-lucide="${item.icon || 'box'}"></i>
        </div>
        <div class="cart-item-details">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">
              <i data-lucide="minus"></i>
            </button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">
              <i data-lucide="plus"></i>
            </button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `).join('');
  }

  cartTotalEl.textContent = formatPrice(getCartTotal());

  // Update checkout summary
  updateCheckoutSummary();

  lucide.createIcons();
}

function updateCheckoutSummary() {
  const summaryItems = document.getElementById('summaryItems');
  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (summaryItems) {
    if (state.cart.length === 0) {
      summaryItems.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No items in cart</p>';
    } else {
      summaryItems.innerHTML = state.cart.map(item => `
        <div class="summary-item">
          <div class="summary-item-image">
            <i data-lucide="${item.icon || 'box'}"></i>
          </div>
          <div class="summary-item-details">
            <div class="summary-item-title">${item.title}</div>
            <div class="summary-item-qty">Qty: ${item.quantity}</div>
          </div>
          <div class="summary-item-price">${formatPrice(item.price * item.quantity)}</div>
        </div>
      `).join('');
    }
  }

  const subtotalEl = document.getElementById('summarySubtotal');
  const shippingEl = document.getElementById('summaryShipping');
  const taxEl = document.getElementById('summaryTax');
  const totalEl = document.getElementById('summaryTotal');

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  if (taxEl) taxEl.textContent = formatPrice(tax);
  if (totalEl) totalEl.textContent = formatPrice(total);

  lucide.createIcons();
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

// ============================================
// PRODUCT RENDERING
// ============================================

function createProductCard(product, isfeatured = false) {
  const badgeHtml = product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : '';
  const oldPriceHtml = product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : '';

  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        ${badgeHtml}
        <i data-lucide="${product.icon || 'box'}" style="width: 64px; height: 64px;"></i>
      </div>
      <div class="product-content">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-price">
          <span class="price-current">${product.price === 0 ? 'FREE' : formatPrice(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="addToCart(PRODUCTS.shop.find(p => p.id === '${product.id}') || PRODUCTS.tools.find(p => p.id === '${product.id}'))">
            <i data-lucide="shopping-cart"></i> Add
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  // Featured products (first 4 from shop)
  const featuredEl = document.getElementById('featuredProducts');
  if (featuredEl) {
    featuredEl.innerHTML = PRODUCTS.shop.slice(0, 4).map(p => createProductCard(p, true)).join('');
  }

  // All shop products
  const shopEl = document.getElementById('shopProducts');
  if (shopEl) {
    shopEl.innerHTML = PRODUCTS.shop.map(p => createProductCard(p)).join('');
    document.getElementById('productCount').textContent = PRODUCTS.shop.length;
  }

  // Tools
  const toolsEl = document.getElementById('toolsProducts');
  if (toolsEl) {
    toolsEl.innerHTML = PRODUCTS.tools.map(p => createProductCard(p)).join('');
  }

  // Parts
  const partsEl = document.getElementById('partsGrid');
  if (partsEl) {
    partsEl.innerHTML = PRODUCTS.parts.map(p => `
      <div class="part-card">
        <div class="part-icon">
          <i data-lucide="${p.icon || 'cog'}"></i>
        </div>
        <h3 class="part-title">${p.title}</h3>
        <p class="part-compatibility">${p.compatibility.join(', ')}</p>
        <div class="part-price">${formatPrice(p.price)}</div>
        <button class="btn btn-primary btn-sm" style="margin-top: 12px;" onclick="addToCart(${JSON.stringify(p).replace(/"/g, '&quot;')})">
          <i data-lucide="shopping-cart"></i> Add to Cart
        </button>
      </div>
    `).join('');
  }

  lucide.createIcons();
}

// ============================================
// PAGE ROUTING
// ============================================

function navigateTo(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // Show target page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    state.currentPage = pageId;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${pageId}`);
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Trigger animations for new page
    setTimeout(() => {
      initScrollAnimations();
      if (pageId === 'custom') initCustomPreview();
    }, 100);
  }

  // Close mobile menu
  document.getElementById('mobileMenu').classList.remove('open');
}

function initNavigation() {
  // Handle nav link clicks
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('href').substring(1);
      navigateTo(pageId);
      history.pushState(null, '', `#${pageId}`);
    });
  });

  // Handle initial hash
  if (window.location.hash) {
    const pageId = window.location.hash.substring(1);
    navigateTo(pageId);
  }

  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    const pageId = window.location.hash.substring(1) || 'home';
    navigateTo(pageId);
  });
}

// ============================================
// THREE.JS HERO ANIMATION
// ============================================

function initHeroAnimation() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x00d4ff, 1, 100);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xa855f7, 0.5, 100);
  pointLight2.position.set(-5, -5, 5);
  scene.add(pointLight2);

  const cyanLight = new THREE.PointLight(0x00d4ff, 2, 20);
  cyanLight.position.set(0, 0, 3);
  scene.add(cyanLight);

  // Create 3D Printer representation
  const printerGroup = new THREE.Group();

  // Base/Frame
  const frameMaterial = new THREE.MeshPhongMaterial({
    color: 0x1a1a24,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.1,
    shininess: 100
  });

  // Frame pillars
  const pillarGeo = new THREE.BoxGeometry(0.08, 3, 0.08);
  const positions = [
    [-1, 0, -1], [1, 0, -1], [-1, 0, 1], [1, 0, 1]
  ];

  positions.forEach(pos => {
    const pillar = new THREE.Mesh(pillarGeo, frameMaterial);
    pillar.position.set(...pos);
    printerGroup.add(pillar);
  });

  // Top frame
  const topFrameGeo = new THREE.BoxGeometry(2.2, 0.1, 2.2);
  const topFrame = new THREE.Mesh(topFrameGeo, frameMaterial);
  topFrame.position.y = 1.5;
  printerGroup.add(topFrame);

  // Bottom plate
  const bottomPlateGeo = new THREE.BoxGeometry(2, 0.1, 2);
  const bottomPlateMat = new THREE.MeshPhongMaterial({
    color: 0x00d4ff,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.3,
    transparent: true,
    opacity: 0.8
  });
  const bottomPlate = new THREE.Mesh(bottomPlateGeo, bottomPlateMat);
  bottomPlate.position.y = -1.4;
  printerGroup.add(bottomPlate);

  // Build plate (glowing)
  const buildPlateGeo = new THREE.BoxGeometry(1.6, 0.02, 1.6);
  const buildPlateMat = new THREE.MeshPhongMaterial({
    color: 0x00d4ff,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.9
  });
  const buildPlate = new THREE.Mesh(buildPlateGeo, buildPlateMat);
  buildPlate.position.y = -1.3;
  printerGroup.add(buildPlate);

  // Print head
  const printHeadGroup = new THREE.Group();

  const printHeadGeo = new THREE.BoxGeometry(0.4, 0.3, 0.4);
  const printHeadMat = new THREE.MeshPhongMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: 0.3
  });
  const printHead = new THREE.Mesh(printHeadGeo, printHeadMat);
  printHeadGroup.add(printHead);

  // Nozzle
  const nozzleGeo = new THREE.ConeGeometry(0.05, 0.15, 8);
  const nozzleMat = new THREE.MeshPhongMaterial({
    color: 0xff6b35,
    emissive: 0xff6b35,
    emissiveIntensity: 0.5
  });
  const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
  nozzle.position.y = -0.2;
  nozzle.rotation.x = Math.PI;
  printHeadGroup.add(nozzle);

  printHeadGroup.position.set(0, 0.5, 0);
  printerGroup.add(printHeadGroup);

  // Create a printed object (cube being printed)
  const objectGroup = new THREE.Group();
  const layers = 5;
  const layerHeight = 0.08;
  const cubeSize = 0.6;

  for (let i = 0; i < layers; i++) {
    const layerGeo = new THREE.BoxGeometry(cubeSize - (i * 0.02), layerHeight, cubeSize - (i * 0.02));
    const layerMat = new THREE.MeshPhongMaterial({
      color: i % 2 === 0 ? 0x00d4ff : 0xa855f7,
      emissive: i % 2 === 0 ? 0x00d4ff : 0xa855f7,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.9
    });
    const layer = new THREE.Mesh(layerGeo, layerMat);
    layer.position.y = -1.2 + (i * layerHeight) + (layerHeight / 2);
    objectGroup.add(layer);
  }
  printerGroup.add(objectGroup);

  // Gantry bars
  const gantryGeo = new THREE.BoxGeometry(1.8, 0.06, 0.06);
  const gantry = new THREE.Mesh(gantryGeo, frameMaterial);
  gantry.position.y = 0.65;
  printerGroup.add(gantry);

  // Z-axis rods
  const rodGeo = new THREE.CylinderGeometry(0.03, 0.03, 3, 8);
  const rodMat = new THREE.MeshPhongMaterial({ color: 0x606070, shininess: 150 });
  [-0.9, 0.9].forEach(x => {
    [-0.9, 0.9].forEach(z => {
      const rod = new THREE.Mesh(rodGeo, rodMat);
      rod.position.set(x, 0, z);
      printerGroup.add(rod);
    });
  });

  scene.add(printerGroup);

  // Particles
  const particlesGeo = new THREE.BufferGeometry();
  const particleCount = 100;
  const positions_p = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i++) {
    positions_p[i] = (Math.random() - 0.5) * 10;
  }

  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions_p, 3));

  const particlesMat = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.03,
    transparent: true,
    opacity: 0.6
  });

  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  // Animation variables
  let time = 0;
  let printProgress = 0;

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Rotate printer slowly
    printerGroup.rotation.y = Math.sin(time * 0.3) * 0.3;

    // Animate print head
    printHeadGroup.position.x = Math.sin(time * 2) * 0.6;
    printHeadGroup.position.z = Math.cos(time * 2) * 0.6;
    printHeadGroup.position.y = 0.5 + Math.sin(time * 3) * 0.1;

    // Pulse glow on build plate
    buildPlate.material.emissiveIntensity = 0.5 + Math.sin(time * 4) * 0.3;
    bottomPlate.material.emissiveIntensity = 0.2 + Math.sin(time * 2) * 0.1;

    // Pulse cyan light
    cyanLight.intensity = 1.5 + Math.sin(time * 3) * 0.5;

    // Animate particles
    particles.rotation.y += 0.001;
    const positions = particles.geometry.attributes.position.array;
    for (let i = 1; i < positions.length; i += 3) {
      positions[i] += 0.002;
      if (positions[i] > 5) positions[i] = -5;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ============================================
// CUSTOM PRINTING PREVIEW
// ============================================

function initCustomPreview() {
  const canvas = document.getElementById('previewCanvas');
  if (!canvas) return;

  const existingCanvas = canvas;
  while (existingCanvas.firstChild) {
    existingCanvas.removeChild(existingCanvas.firstChild);
  }

  const placeholder = document.getElementById('previewPlaceholder');

  // Only show placeholder if no file uploaded
  if (!state.selectedFile) {
    placeholder.style.display = 'flex';
    return;
  }

  placeholder.style.display = 'none';

  // Simple scene for preview
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 3;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x00d4ff, 1, 100);
  pointLight.position.set(3, 3, 3);
  scene.add(pointLight);

  // Create a rotating cube as placeholder
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshPhongMaterial({
    color: 0x00d4ff,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.9
  });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  // Add edges
  const edges = new THREE.EdgesGeometry(geometry);
  const lineMat = new THREE.LineBasicMaterial({ color: 0xa855f7 });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  cube.add(wireframe);

  // Animation
  function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
  }

  animate();

  // Update preview stats
  document.getElementById('modelDimensions').textContent = '~50 x 50 x 50 mm';
  document.getElementById('modelVolume').textContent = '~125 cm³';
  document.getElementById('modelTriangles').textContent = '12,288';
}

// ============================================
// FILE UPLOAD HANDLING
// ============================================

function initFileUpload() {
  const uploadZone = document.getElementById('uploadZone');
  const fileInput = document.getElementById('fileInput');
  const uploadPreview = document.getElementById('uploadPreview');
  const fileNameEl = document.getElementById('fileName');
  const removeFileBtn = document.getElementById('removeFile');

  if (!uploadZone) return;

  // Click to upload
  uploadZone.addEventListener('click', () => fileInput.click());

  // Drag and drop
  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });

  uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
  });

  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  });

  // File input change
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleFileUpload(file);
  });

  // Remove file
  removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.selectedFile = null;
    fileInput.value = '';
    uploadPreview.hidden = true;
    uploadZone.querySelector('.upload-content').hidden = false;
    document.getElementById('previewPlaceholder').style.display = 'flex';
    document.getElementById('modelDimensions').textContent = '--';
    document.getElementById('modelVolume').textContent = '--';
    document.getElementById('modelTriangles').textContent = '--';
  });

  function handleFileUpload(file) {
    // Validate file type
    const validTypes = ['.stl', '.obj', '.3mf', '.step', '.step'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(ext)) {
      showToast('Please upload a valid 3D file (STL, OBJ, 3MF, STEP)', 'error');
      return;
    }

    state.selectedFile = file;
    fileNameEl.textContent = file.name;
    uploadZone.querySelector('.upload-content').hidden = true;
    uploadPreview.hidden = false;

    // Initialize preview
    initCustomPreview();

    showToast('File uploaded successfully!');
  }
}

// ============================================
// WIZARD NAVIGATION
// ============================================

function initWizard() {
  const prevBtn = document.getElementById('wizardPrev');
  const nextBtn = document.getElementById('wizardNext');
  const submitQuoteBtn = document.getElementById('submitQuote');

  if (!prevBtn || !nextBtn) return;

  function updateWizardUI() {
    // Update step indicators
    document.querySelectorAll('.step-indicator').forEach((ind, i) => {
      ind.classList.toggle('active', i + 1 === state.wizardStep);
    });

    // Show/hide steps
    document.querySelectorAll('.wizard-step').forEach((step, i) => {
      step.classList.toggle('active', i + 1 === state.wizardStep);
    });

    // Update navigation buttons
    prevBtn.hidden = state.wizardStep === 1;
    nextBtn.hidden = state.wizardStep === 4;
    if (submitQuoteBtn) submitQuoteBtn.style.display = state.wizardStep === 4 ? 'inline-flex' : 'none';

    // Update quote
    if (state.wizardStep === 4) {
      updateQuote();
    }
  }

  function updateQuote() {
    const material = state.customPrint.material;
    const quantity = state.customPrint.quantity;
    const infill = state.customPrint.infill;

    const materialPrices = {
      pla: 15, petg: 20, abs: 18, resin: 35, nylon: 30, tpu: 25
    };

    const finishingPrices = {
      none: 0, sanding: 10, painting: 25, plating: 50
    };

    const basePrice = materialPrices[material] || 15;
    const finishing = finishingPrices[state.customPrint.finishing] || 0;
    const total = (basePrice + finishing) * quantity;

    document.getElementById('estTime').textContent = `${Math.floor(Math.random() * 4 + 2)}-${Math.floor(Math.random() * 4 + 6)} hours`;
    document.getElementById('estMaterial').textContent = `~${Math.floor(Math.random() * 50 + 30)}g`;
    document.getElementById('materialCost').textContent = formatPrice(basePrice * quantity);
    document.getElementById('serviceFee').textContent = formatPrice(finishing);
    document.getElementById('totalEstimate').textContent = formatPrice(total);
  }

  prevBtn.addEventListener('click', () => {
    if (state.wizardStep > 1) {
      state.wizardStep--;
      updateWizardUI();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (state.wizardStep < 4) {
      state.wizardStep++;
      updateWizardUI();
    }
  });

  // Material selection
  document.querySelectorAll('input[name="material"]').forEach(input => {
    input.addEventListener('change', (e) => {
      state.customPrint.material = e.target.value;
    });
  });

  // Form inputs
  const quantityInput = document.getElementById('printQuantity');
  if (quantityInput) {
    quantityInput.addEventListener('change', (e) => {
      state.customPrint.quantity = parseInt(e.target.value) || 1;
    });
  }

  const infillSelect = document.getElementById('infillDensity');
  if (infillSelect) {
    infillSelect.addEventListener('change', (e) => {
      state.customPrint.infill = parseInt(e.target.value);
    });
  }

  const finishingSelect = document.getElementById('finishing');
  if (finishingSelect) {
    finishingSelect.addEventListener('change', (e) => {
      state.customPrint.finishing = e.target.value;
    });
  }

  const layerHeightSelect = document.getElementById('layerHeight');
  if (layerHeightSelect) {
    layerHeightSelect.addEventListener('change', (e) => {
      state.customPrint.layerHeight = parseFloat(e.target.value);
    });
  }

  // Submit quote
  if (submitQuoteBtn) {
    submitQuoteBtn.addEventListener('click', () => {
      const email = document.getElementById('quoteEmail')?.value;
      if (!email) {
        showToast('Please enter your email address', 'error');
        return;
      }
      if (!state.selectedFile) {
        showToast('Please upload a file first', 'error');
        return;
      }

      showToast('Quote request submitted! We\'ll email you shortly.');
      // Reset wizard
      state.wizardStep = 1;
      state.selectedFile = null;
      updateWizardUI();
      document.getElementById('uploadPreview').hidden = true;
      document.getElementById('uploadZone').querySelector('.upload-content').hidden = false;
    });
  }

  updateWizardUI();
}

// ============================================
// TOOLS TABS
// ============================================

function initToolsTabs() {
  const tabs = document.querySelectorAll('.tool-tab');
  const content = document.getElementById('toolsProducts');

  if (!tabs.length || !content) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Filter products
      const category = tab.dataset.tab;
      const filtered = PRODUCTS.tools.filter(p => p.category === category);

      content.innerHTML = filtered.map(p => createProductCard(p)).join('');
      lucide.createIcons();
    });
  });
}

// ============================================
// PARTS SEARCH & FILTER
// ============================================

function initPartsSearch() {
  const searchInput = document.getElementById('partsSearch');
  const printerSelect = document.getElementById('printerSelect');
  const partsGrid = document.getElementById('partsGrid');

  if (!searchInput || !partsGrid) return;

  function filterParts() {
    const query = searchInput.value.toLowerCase();
    const printer = printerSelect.value;

    const filtered = PRODUCTS.parts.filter(part => {
      const matchesSearch = part.title.toLowerCase().includes(query) ||
        part.compatibility.some(c => c.toLowerCase().includes(query));
      const matchesPrinter = !printer ||
        part.compatibility.some(c => c.toLowerCase().includes(printer.replace('-', ' ')));
      return matchesSearch && matchesPrinter;
    });

    partsGrid.innerHTML = filtered.map(p => `
      <div class="part-card">
        <div class="part-icon">
          <i data-lucide="${p.icon || 'cog'}"></i>
        </div>
        <h3 class="part-title">${p.title}</h3>
        <p class="part-compatibility">${p.compatibility.join(', ')}</p>
        <div class="part-price">${formatPrice(p.price)}</div>
        <button class="btn btn-primary btn-sm" style="margin-top: 12px;" onclick="addToCart(${JSON.stringify(p).replace(/"/g, '&quot;')})">
          <i data-lucide="shopping-cart"></i> Add to Cart
        </button>
      </div>
    `).join('');

    lucide.createIcons();
  }

  searchInput.addEventListener('input', filterParts);
  printerSelect?.addEventListener('change', filterParts);
}

// ============================================
// MODALS
// ============================================

function initModals() {
  // Request Part Modal
  const requestPartBtn = document.getElementById('requestPartBtn');
  const requestModal = document.getElementById('requestModal');
  const modalClose = document.getElementById('modalClose');
  const partRequestForm = document.getElementById('partRequestForm');

  if (requestPartBtn && requestModal) {
    requestPartBtn.addEventListener('click', () => {
      requestModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    modalClose?.addEventListener('click', () => {
      requestModal.classList.remove('open');
      document.body.style.overflow = '';
    });

    requestModal.addEventListener('click', (e) => {
      if (e.target === requestModal) {
        requestModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    partRequestForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Part request submitted! We\'ll contact you soon.');
      requestModal.classList.remove('open');
      document.body.style.overflow = '';
      partRequestForm.reset();
    });
  }

  // Success Modal
  const successModal = document.getElementById('successModal');
  const placeOrderBtn = document.getElementById('placeOrder');

  if (placeOrderBtn && successModal) {
    placeOrderBtn.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
      }

      // Validate form
      const required = ['firstName', 'lastName', 'checkoutEmail', 'address', 'city', 'state', 'zip'];
      let valid = true;

      required.forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          el.style.borderColor = 'var(--accent-orange)';
          valid = false;
        } else if (el) {
          el.style.borderColor = '';
        }
      });

      if (!valid) {
        showToast('Please fill in all required fields', 'error');
        return;
      }

      // Show success
      document.getElementById('orderNumber').textContent = generateOrderNumber();
      successModal.classList.add('open');
      document.body.style.overflow = 'hidden';

      // Clear cart
      state.cart = [];
      updateCartUI();
    });
  }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
  // Animate stats counters
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !el.classList.contains('counted')) {
          el.classList.add('counted');
          const counter = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target;
              clearInterval(counter);
            } else {
              el.textContent = Math.floor(current);
            }
          }, 16);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(el);
  });

  // Animate elements on scroll
  const animateElements = document.querySelectorAll('.category-card, .step-card, .testimonial-card, .product-card');
  animateElements.forEach(el => {
    el.classList.add('animate-on-scroll');
  });

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  animateElements.forEach(el => scrollObserver.observe(el));
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ============================================
// MOBILE MENU
// ============================================

function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// ============================================
// FILTER SYSTEM
// ============================================

function initFilters() {
  const checkboxes = document.querySelectorAll('.filter-checkbox input');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const resetBtn = document.getElementById('resetFilters');
  const sortSelect = document.getElementById('shopSort');

  if (!checkboxes.length) return;

  function applyFilters() {
    const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const materials = Array.from(document.querySelectorAll('input[name="material"]:checked')).map(cb => cb.value);
    const maxPrice = parseInt(priceRange?.value || 500);
    const sortBy = sortSelect?.value || 'featured';

    let filtered = PRODUCTS.shop.filter(product => {
      const matchesCategory = categories.includes(product.category);
      const matchesMaterial = materials.length === 0 || materials.includes(product.category);
      const matchesPrice = product.price <= maxPrice;
      return matchesCategory && matchesMaterial && matchesPrice;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    const shopEl = document.getElementById('shopProducts');
    if (shopEl) {
      shopEl.innerHTML = filtered.map(p => createProductCard(p)).join('');
      document.getElementById('productCount').textContent = filtered.length;
      lucide.createIcons();
    }
  }

  checkboxes.forEach(cb => cb.addEventListener('change', applyFilters));
  priceRange?.addEventListener('input', (e) => {
    priceValue.textContent = e.target.value;
    applyFilters();
  });
  sortSelect?.addEventListener('change', applyFilters);
  resetBtn?.addEventListener('click', () => {
    checkboxes.forEach(cb => cb.checked = cb.defaultChecked);
    if (priceRange) {
      priceRange.value = 500;
      priceValue.textContent = '500';
    }
    applyFilters();
  });
}

// ============================================
// NEWSLETTER
// ============================================

function initNewsletter() {
  const form = document.getElementById('newsletterForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input').value;
      if (email) {
        showToast('Thanks for subscribing! Check your inbox.');
        form.reset();
      }
    });
  }
}

// ============================================
// DESIGN LIBRARY
// ============================================

function renderDesigns() {
  const grid = document.getElementById('designsGrid');
  if (!grid) return;

  grid.innerHTML = DESIGNS.map(design => `
    <div class="design-card" onclick="openDesignModal('${design.id}')">
      <div class="design-card-image">
        <img src="${design.image}" alt="${design.title}" loading="lazy" />
        ${design.badge ? `<span class="design-card-badge ${design.badge}">${design.badge}</span>` : ''}
      </div>
      <div class="design-card-content">
        <div class="design-card-category">${design.category}</div>
        <h3 class="design-card-title">${design.title}</h3>
        <div class="design-card-footer">
          <div class="design-card-author">
            <img src="${design.authorAvatar}" alt="${design.author}" />
            <span>${design.author}</span>
          </div>
          <span class="design-card-price">$${design.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTrending() {
  const track = document.getElementById('trendingTrack');
  if (!track) return;

  const trending = DESIGNS.filter(d => d.trending).slice(0, 5);
  track.innerHTML = trending.map((design, i) => `
    <div class="trending-card" onclick="openDesignModal('${design.id}')">
      <div class="trending-card-image">
        <img src="${design.image}" alt="${design.title}" loading="lazy" />
      </div>
      <div class="trending-card-content">
        <span class="trending-rank">${i + 1}</span>
        <h4>${design.title}</h4>
        <span>${design.downloads.toLocaleString()} downloads</span>
      </div>
    </div>
  `).join('');

  // Render designers
  const designersGrid = document.getElementById('designersGrid');
  if (designersGrid) {
    designersGrid.innerHTML = DESIGNERS.map(d => `
      <div class="designer-card">
        <div class="designer-avatar">
          <img src="${d.avatar}" alt="${d.name}" loading="lazy" />
        </div>
        <h4>${d.name}</h4>
        <span>${d.specialty}</span>
        <div class="designer-stats">
          <div class="designer-stat">
            <strong>${d.designs}</strong>
            <span>Designs</span>
          </div>
          <div class="designer-stat">
            <strong>${(d.sales / 1000).toFixed(1)}k</strong>
            <span>Sales</span>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function openDesignModal(designId) {
  const design = DESIGNS.find(d => d.id === designId);
  if (!design) return;

  document.getElementById('modalDesignCategory').textContent = design.category;
  document.getElementById('modalDesignTitle').textContent = design.title;
  document.getElementById('modalAuthorAvatar').src = design.authorAvatar;
  document.getElementById('modalAuthorName').textContent = design.author;
  document.getElementById('modalDesignDesc').textContent = design.description;
  document.getElementById('modalDownloads').textContent = design.downloads.toLocaleString();
  document.getElementById('modalPrints').textContent = design.prints.toLocaleString();
  document.getElementById('modalWeight').textContent = design.suggestedWeight + 'g';
  document.getElementById('modalPricePersonal').textContent = '$' + design.price.toFixed(2);
  document.getElementById('modalPriceCommercial').textContent = '$' + design.commercialPrice.toFixed(2);

  document.getElementById('designModal').classList.add('open');
  document.body.style.overflow = 'hidden';

  // Initialize 3D preview
  initDesignPreview();
  lucide.createIcons();
}

function closeDesignModal() {
  document.getElementById('designModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initDesignPreview() {
  const canvas = document.getElementById('designModalCanvas');
  if (!canvas) return;

  // Clear existing
  while (canvas.firstChild) canvas.removeChild(canvas.firstChild);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 3;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0x00d4ff, 1, 100);
  pointLight.position.set(3, 3, 3);
  scene.add(pointLight);

  const geometry = new THREE.TorusKnotGeometry(0.6, 0.2, 100, 16);
  const material = new THREE.MeshPhongMaterial({
    color: 0x00d4ff,
    emissive: 0x00d4ff,
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.9
  });
  const torusKnot = new THREE.Mesh(geometry, material);
  scene.add(torusKnot);

  function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.01;
    torusKnot.rotation.y += 0.01;
    renderer.render(scene, camera);
  }
  animate();
}

function initDesignsModal() {
  const buyBtn = document.getElementById('buyDesignBtn');
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      const title = document.getElementById('modalDesignTitle').textContent;
      addToCart({
        id: 'design-' + Date.now(),
        title: title + ' (License)',
        price: parseFloat(document.querySelector('input[name="license"]:checked').nextElementSibling.querySelector('.option-price').textContent.replace('$', '')),
        icon: 'file'
      });
      closeDesignModal();
    });
  }
}

function initDesignUpload() {
  const uploadZone = document.getElementById('designUploadZone');
  const fileInput = document.getElementById('designFileInput');
  const uploadPreview = document.getElementById('designUploadPreview');
  const fileCount = document.getElementById('designFileCount');
  const uploadForm = document.getElementById('uploadDesignForm');

  if (!uploadZone) return;

  uploadZone.addEventListener('click', () => fileInput?.click());

  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });

  uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
  });

  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleDesignFiles(files);
    }
  });

  fileInput?.addEventListener('change', (e) => {
    handleDesignFiles(e.target.files);
  });

  function handleDesignFiles(files) {
    if (uploadZone.querySelector('.upload-content')) {
      uploadZone.querySelector('.upload-content').hidden = true;
    }
    uploadPreview.hidden = false;
    fileCount.textContent = files.length + ' file(s) selected';
  }

  uploadForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Design submitted successfully! We\'ll review it within 24 hours.');
    document.getElementById('uploadDesignModal').classList.remove('open');
    uploadForm.reset();
    uploadPreview.hidden = true;
    if (uploadZone.querySelector('.upload-content')) {
      uploadZone.querySelector('.upload-content').hidden = false;
    }
  });

  // Close modal handlers
  document.getElementById('uploadDesignModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'uploadDesignModal') {
      document.getElementById('uploadDesignModal').classList.remove('open');
    }
  });
}

// ============================================
// BLOG
// ============================================

function renderBlog() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;

  grid.innerHTML = BLOG_POSTS.filter(p => !p.featured).map(post => `
    <div class="blog-card" onclick="openBlogModal('${post.id}')">
      <div class="blog-card-image">
        <img src="${post.image}" alt="${post.title}" loading="lazy" />
      </div>
      <div class="blog-card-content">
        <span class="post-category">${post.category}</span>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="post-meta">
          <img src="${post.authorAvatar}" alt="${post.author}" />
          <span>${post.author}</span>
          <span>•</span>
          <span>${post.date}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function openBlogModal(postId) {
  const post = BLOG_POSTS.find(p => p.id === postId);
  if (!post) return;

  document.getElementById('modalPostCategory').textContent = post.category;
  document.getElementById('modalPostTitle').textContent = post.title;
  document.getElementById('modalPostAuthor').textContent = post.author;
  document.getElementById('modalPostImage').src = post.image;
  document.getElementById('modalPostDate').textContent = post.date;
  document.getElementById('modalPostContent').innerHTML = `
    <p>${post.excerpt}</p>
    <p>${post.content}</p>
  `;

  document.getElementById('blogModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeBlogModal() {
  document.getElementById('blogModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initBlogModal() {
  document.getElementById('blogModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'blogModal') closeBlogModal();
  });

  document.getElementById('blogNewsletter')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thanks for subscribing to our blog!');
    e.target.reset();
  });
}

// ============================================
// SAVED ITEMS TABS
// ============================================

function initSavedTabs() {
  const tabs = document.querySelectorAll('.saved-tab');
  const sections = document.querySelectorAll('.saved-section');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Show corresponding section
      const tabName = tab.dataset.tab;
      sections.forEach(section => {
        section.classList.toggle('active', section.id === 'saved' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
      });
    });
  });
}

// ============================================
// ORDERS FILTERS
// ============================================

function initOrdersFilters() {
  const filters = document.querySelectorAll('.order-filter');
  const orders = document.querySelectorAll('.order-card');

  if (!filters.length) return;

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      // Update active filter
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      // Filter orders
      const filterValue = filter.dataset.filter;
      orders.forEach(order => {
        if (filterValue === 'all') {
          order.style.display = 'block';
        } else {
          const status = order.querySelector('.order-status').classList.contains(filterValue);
          order.style.display = status ? 'block' : 'none';
        }
      });
    });
  });
}

// ============================================
// ACCOUNT NAV
// ============================================

function initAccountNav() {
  const navItems = document.querySelectorAll('.account-nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

// ============================================
// MATERIAL CALCULATOR
// ============================================

function initCalculator() {
  const xInput = document.getElementById('calcX');
  const yInput = document.getElementById('calcY');
  const zInput = document.getElementById('calcZ');
  const infillSlider = document.getElementById('calcInfill');
  const infillValue = document.getElementById('calcInfillValue');
  const materialSelect = document.getElementById('calcMaterial');
  const layerSelect = document.getElementById('calcLayer');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const slicerBtns = document.querySelectorAll('.slicer-btn');

  if (!xInput) return;

  function calculate() {
    const x = parseFloat(xInput.value) || 50;
    const y = parseFloat(yInput.value) || 50;
    const z = parseFloat(zInput.value) || 50;
    const infill = parseInt(infillSlider?.value) || 20;
    const material = materialSelect?.value || 'pla';
    const layerHeight = parseFloat(layerSelect?.value) || 0.2;

    // Volume in cm³
    const volume = (x * y * z) / 1000;

    // Filament length (rough estimate)
    const density = {
      pla: 1.24, petg: 1.27, abs: 1.04, resin: 1.1, nylon: 1.14, tpu: 1.21
    };
    const weight = volume * (density[material] || 1.24) * (infill / 100);
    const length = (weight / 0.8) * 100; // rough meters

    // Time estimation
    const printTime = (x * y * z * layerHeight) / 5000; // minutes
    const hours = Math.floor(printTime / 60);
    const mins = Math.floor(printTime % 60);

    // Cost
    const prices = { pla: 0.025, petg: 0.03, abs: 0.028, resin: 0.08, nylon: 0.045, tpu: 0.04 };
    const cost = weight * (prices[material] || 0.025);

    // Update UI
    document.getElementById('resultVolume').textContent = volume.toFixed(1) + ' cm³';
    document.getElementById('resultLength').textContent = '~' + length.toFixed(1) + ' meters';
    document.getElementById('resultWeight').textContent = '~' + weight.toFixed(0) + 'g';
    document.getElementById('resultTime').textContent = `~${hours}h ${mins}m`;
    document.getElementById('resultCost').textContent = '$' + cost.toFixed(2);

    // Time breakdown
    document.getElementById('timePrint').textContent = `~${Math.floor(printTime * 0.6)}m`;
    document.getElementById('timeInfill').textContent = `~${Math.floor(printTime * 0.25)}m`;
    document.getElementById('timeWalls').textContent = `~${Math.floor(printTime * 0.15)}m`;
    document.getElementById('timeFill').style.width = (printTime / 10) + '%';
  }

  // Event listeners
  [xInput, yInput, zInput].forEach(input => {
    input?.addEventListener('input', calculate);
  });

  infillSlider?.addEventListener('input', () => {
    infillValue.textContent = infillSlider.value + '%';
    calculate();
  });

  materialSelect?.addEventListener('change', calculate);
  layerSelect?.addEventListener('change', calculate);

  // Presets
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const shape = btn.dataset.shape;
      switch (shape) {
        case 'cube':
          xInput.value = 50; yInput.value = 50; zInput.value = 50;
          break;
        case 'cylinder':
          xInput.value = 40; yInput.value = 40; zInput.value = 60;
          break;
        case 'sphere':
          xInput.value = 50; yInput.value = 50; zInput.value = 50;
          break;
      }
      calculate();
    });
  });

  // Slicer presets
  slicerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      slicerBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = btn.dataset.slicer;
      switch (preset) {
        case 'strong':
          infillSlider.value = 60;
          infillValue.textContent = '60%';
          layerSelect.value = '0.2';
          break;
        case 'fast':
          infillSlider.value = 15;
          infillValue.textContent = '15%';
          layerSelect.value = '0.3';
          break;
        case 'detail':
          infillSlider.value = 30;
          infillValue.textContent = '30%';
          layerSelect.value = '0.1';
          break;
        default:
          infillSlider.value = 20;
          infillValue.textContent = '20%';
          layerSelect.value = '0.2';
      }
      calculate();
    });
  });

  // Save calculation
  document.getElementById('saveCalcBtn')?.addEventListener('click', () => {
    const name = prompt('Name this calculation:');
    if (name) {
      showToast('Calculation saved!');
    }
  });

  // Initial calculation
  calculate();
}

// ============================================
// TILT EFFECT
// ============================================

function initTiltEffect() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============================================
// INITIALIZATION
// ============================================

function init() {
  // Render products
  renderProducts();
  renderDesigns();
  renderBlog();
  renderTrending();

  // Initialize all modules
  initNavigation();
  initHeroAnimation();
  initFileUpload();
  initWizard();
  initToolsTabs();
  initPartsSearch();
  initModals();
  initNavbarScroll();
  initMobileMenu();
  initFilters();
  initNewsletter();
  initScrollAnimations();
  initTiltEffect();
  initCalculator();
  initDesignsModal();
  initBlogModal();
  initAuth();
  initSavedTabs();
  initOrdersFilters();
  initAccountNav();

  // Initialize Lucide icons
  lucide.createIcons();

  // Cart sidebar
  document.getElementById('cartBtn')?.addEventListener('click', openCart);
  document.getElementById('cartClose')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Your cart is empty!', 'error');
      return;
    }
    closeCart();
    navigateTo('checkout');
    history.pushState(null, '', '#checkout');
  });

  // Design Library
  document.getElementById('browseAllDesigns')?.addEventListener('click', () => {
    document.getElementById('designsGrid')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('submitDesign')?.addEventListener('click', () => {
    document.getElementById('uploadDesignModal')?.classList.add('open');
  });
  initDesignUpload();

  // Profile and settings forms
  document.getElementById('profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.user) {
      state.user.firstName = document.getElementById('profileFirstName').value;
      state.user.lastName = document.getElementById('profileLastName').value;
      localStorage.setItem('printforge_user', JSON.stringify(state.user));
      updateAuthUI();
      updateAccountUI();
    }
    showToast('Profile updated successfully!');
  });

  // GSAP animations if available
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax hero
    gsap.to('.hero-content', {
      yPercent: 50,
      opacity: 0,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  console.log('PrintForge initialized successfully');
}

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
