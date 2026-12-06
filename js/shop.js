"use strict";

(function () {
  const STORAGE_KEYS = {
    USERS: "hs_users",
    CURRENT_USER: "hs_current_user",
    FAVORITES: "hs_favorites",
    CART: "hs_cart",
    ORDERS: "hs_orders",
    PROMO: "hs_cart_promo",
  };

  // Справочник товаров (синхронизирован с catalog.html и index.html)
  const PRODUCTS = {
    "rtx-4070-super": {
      id: "rtx-4070-super",
      title: "Видеокарта MSI GeForce RTX 4070 SUPER GAMING X SLIM 12GB",
      shortTitle: "Видеокарта MSI GeForce RTX 4070 SUPER 12GB",
      category: "Видеокарты",
      price: 68990,
      oldPrice: null,
      image: "images/gpu-rtx4070.webp",
      badge: "Хит",
      badgeClass: "product-card--featured",
    },
    "rtx-4080-super": {
      id: "rtx-4080-super",
      title: "Видеокарта ASUS TUF Gaming GeForce RTX 4080 SUPER OC 16GB",
      shortTitle: "Видеокарта ASUS TUF RTX 4080 SUPER OC 16GB",
      category: "Видеокарты",
      price: 116900,
      oldPrice: 129900,
      image: "images/gpu-rtx4080.webp",
      badge: "Скидка -10%",
      badgeClass: "product-card--discount",
    },
    "rx-7800-xt": {
      id: "rx-7800-xt",
      title: "Видеокарта Sapphire NITRO+ AMD Radeon RX 7800 XT 16GB",
      shortTitle: "Видеокарта Sapphire Radeon RX 7800 XT 16GB",
      category: "Видеокарты",
      price: 58490,
      oldPrice: null,
      image: "images/gpu-rx7800.webp",
      badge: "Хит",
      badgeClass: "product-card--featured",
    },
    "ryzen-7-7800x3d": {
      id: "ryzen-7-7800x3d",
      title: "Процессор AMD Ryzen 7 7800X3D AM5 OEM",
      shortTitle: "Процессор AMD Ryzen 7 7800X3D AM5",
      category: "Процессоры",
      price: 41900,
      oldPrice: null,
      image: "images/cpu-ryzen7.webp",
      badge: "Хит",
      badgeClass: "product-card--featured",
    },
    "core-i7-14700k": {
      id: "core-i7-14700k",
      title: "Процессор Intel Core i7-14700K LGA1700 BOX",
      shortTitle: "Процессор Intel Core i7-14700K BOX",
      category: "Процессоры",
      price: 43900,
      oldPrice: 49900,
      image: "images/cpu-intel-i7.webp",
      badge: "Скидка -12%",
      badgeClass: "product-card--discount",
    },
    "ryzen-5-7500f": {
      id: "ryzen-5-7500f",
      title: "Процессор AMD Ryzen 5 7500F AM5 OEM",
      shortTitle: "Процессор AMD Ryzen 5 7500F AM5",
      category: "Процессоры",
      price: 15990,
      oldPrice: null,
      image: "images/cpu-ryzen5.webp",
      badge: "Новинка",
      badgeClass: "product-card--new",
    },
    "iphone-16-pro": {
      id: "iphone-16-pro",
      title: "Смартфон Apple iPhone 16 Pro 256GB Natural Titanium",
      shortTitle: "Apple iPhone 16 Pro 256GB Titanium",
      category: "Смартфоны",
      price: 119990,
      oldPrice: null,
      image: "images/phone-iphone16.webp",
      badge: "Новинка",
      badgeClass: "product-card--new",
    },
    "galaxy-s24-ultra": {
      id: "galaxy-s24-ultra",
      title: "Смартфон Samsung Galaxy S24 Ultra 12/256GB Titanium Gray",
      shortTitle: "Samsung Galaxy S24 Ultra 12/256GB",
      category: "Смартфоны",
      price: 94990,
      oldPrice: 111990,
      image: "images/phone-s24.webp",
      badge: "Скидка -15%",
      badgeClass: "product-card--discount",
    },
    "xiaomi-14-ultra": {
      id: "xiaomi-14-ultra",
      title: "Смартфон Xiaomi 14 Ultra 16/512GB Black",
      shortTitle: "Xiaomi 14 Ultra 16/512GB Black",
      category: "Смартфоны",
      price: 99990,
      oldPrice: null,
      image: "images/phone-xiaomi14.webp",
      badge: "Новинка",
      badgeClass: "product-card--new",
    },
    "ssd-990-pro": {
      id: "ssd-990-pro",
      title: "SSD-накопитель Samsung 990 PRO 2TB M.2 NVMe",
      shortTitle: "SSD Samsung 990 PRO 2TB M.2 NVMe",
      category: "SSD и периферия",
      price: 19490,
      oldPrice: null,
      image: "images/ssd-990pro.webp",
      badge: "Хит",
      badgeClass: "product-card--featured",
    },
    "keyboard-keychron": {
      id: "keyboard-keychron",
      title: "Клавиатура Keychron K2 Pro QMK/VIA Wireless RGB",
      shortTitle: "Клавиатура Keychron K2 Pro QMK/VIA",
      category: "SSD и периферия",
      price: 10990,
      oldPrice: 12990,
      image: "images/keyboard-keychron.webp",
      badge: "Скидка -15%",
      badgeClass: "product-card--discount",
    },
    "mouse-superlight": {
      id: "mouse-superlight",
      title: "Игровая мышь Logitech G PRO X SUPERLIGHT 2 Black",
      shortTitle: "Logitech G PRO X SUPERLIGHT 2 Black",
      category: "SSD и периферия",
      price: 14490,
      oldPrice: null,
      image: "images/mouse-superlight.webp",
      badge: "",
      badgeClass: "",
    },
  };

  const PROMO_CODES = {
    GORBUSHKA5: { type: "percent", value: 5, label: "-5%" },
    HW2026: { type: "fixed", value: 1500, label: "-1 500 ₽" },
  };

  const DEMO_USER = {
    id: "demo-user",
    name: "Алексей Петров",
    email: "alexey@example.ru",
    phone: "+7 (916) 555-35-35",
    password: "demo123",
    delivery: "pickup",
    address: "г. Москва, ул. Барклая, д. 8",
  };

  const DEFAULT_DEMO_ORDERS = [
    {
      id: "HS-2026-1042",
      userEmail: "alexey@example.ru",
      date: "2026-11-18",
      status: "Выполнен",
      statusDone: true,
      deliveryLabel: "Самовывоз в ТЦ «Горбушкин Двор» (пав. B2-114)",
      items: [
        {
          id: "rtx-4070-super",
          title: "Видеокарта MSI GeForce RTX 4070 SUPER 12GB",
          qty: 1,
          price: 68990,
        },
        {
          id: "ryzen-7-7800x3d",
          title: "Процессор AMD Ryzen 7 7800X3D AM5",
          qty: 1,
          price: 41900,
        },
      ],
      total: 110890,
    },
  ];

  // ---------- Утилиты ----------

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Игнорируем переполнение хранилища
    }
  }

  function formatPrice(value) {
    return `${Number(value).toLocaleString("ru-RU")} ₽`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pluralize(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }

  function getHeartSvg(filled) {
    return `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="${
        filled ? "currentColor" : "none"
      }" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    `;
  }

  let toastTimer = null;
  function showToast(message, linkHref, linkText) {
    let toast = document.getElementById("shop-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "shop-toast";
      toast.className = "shop-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      ${
        linkHref
          ? `<a href="${escapeHtml(linkHref)}">${escapeHtml(linkText)}</a>`
          : ""
      }
    `;
    toast.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  // ---------- Состояние: Авторизация, Избранное, Корзина, Заказы ----------

  function ensureDemoUserSeeded() {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    if (!users.some((u) => u.email.toLowerCase() === DEMO_USER.email)) {
      users.push(DEMO_USER);
      writeStorage(STORAGE_KEYS.USERS, users);
    }
    const orders = readStorage(STORAGE_KEYS.ORDERS, null);
    if (!Array.isArray(orders)) {
      writeStorage(STORAGE_KEYS.ORDERS, DEFAULT_DEMO_ORDERS);
    }
  }

  function getCurrentUser() {
    return readStorage(STORAGE_KEYS.CURRENT_USER, null);
  }

  function setCurrentUser(user) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } else {
      const safeUser = { ...user };
      delete safeUser.password;
      writeStorage(STORAGE_KEYS.CURRENT_USER, safeUser);
    }
    updateHeaderUI();
  }

  function getFavorites() {
    const list = readStorage(STORAGE_KEYS.FAVORITES, []);
    return Array.isArray(list)
      ? list.filter((id) => Boolean(PRODUCTS[id]))
      : [];
  }

  function toggleFavorite(productId) {
    if (!PRODUCTS[productId]) return false;
    const favs = getFavorites();
    const index = favs.indexOf(productId);
    let added = false;
    if (index === -1) {
      favs.push(productId);
      added = true;
    } else {
      favs.splice(index, 1);
    }
    writeStorage(STORAGE_KEYS.FAVORITES, favs);
    updateHeaderUI();
    syncProductButtonsState();
    showToast(
      added ? "Товар добавлен в избранное" : "Товар удалён из избранного",
      added ? "favorites.html" : null,
      added ? "Открыть" : null,
    );
    return added;
  }

  function getCart() {
    const raw = readStorage(STORAGE_KEYS.CART, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((item) => item && PRODUCTS[item.id] && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.floor(Number(item.qty)) }));
  }

  function saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    updateHeaderUI();
    syncProductButtonsState();
  }

  function addToCart(productId, qty = 1) {
    if (!PRODUCTS[productId]) return;
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }
    saveCart(cart);
    showToast("Товар добавлен в корзину", "cart.html", "В корзину");
  }

  function updateCartQty(productId, delta) {
    const cart = getCart();
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
  }

  function removeFromCart(productId) {
    const cart = getCart().filter((entry) => entry.id !== productId);
    saveCart(cart);
  }

  function getCartTotalQty(cart = getCart()) {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  // ---------- Обновление шапки ----------

  function updateHeaderUI() {
    const favCountEl = document.getElementById("header-fav-count");
    const cartCountEl = document.getElementById("header-cart-count");
    const accountLinkEl = document.getElementById("header-account-link");
    const accountLabelEl = document.getElementById("header-account-label");

    const favCount = getFavorites().length;
    if (favCountEl) {
      favCountEl.textContent = String(favCount);
      favCountEl.hidden = favCount === 0;
    }

    const cartQty = getCartTotalQty();
    if (cartCountEl) {
      cartCountEl.textContent = String(cartQty);
      cartCountEl.hidden = cartQty === 0;
    }

    const user = getCurrentUser();
    if (accountLinkEl && accountLabelEl) {
      if (user) {
        const firstName = user.name.trim().split(/\s+/)[0] || "Кабинет";
        accountLinkEl.href = "account.html";
        accountLabelEl.textContent = firstName;
        accountLinkEl.setAttribute(
          "aria-label",
          `Личный кабинет (${user.name})`,
        );
      } else {
        accountLinkEl.href = "login.html";
        accountLabelEl.textContent = "Войти";
        accountLinkEl.setAttribute(
          "aria-label",
          "Войти или открыть личный кабинет",
        );
      }
    }
  }

  // ---------- Гидрация карточек товаров и страницы product.html ----------

  function extractIdFromCard(card) {
    const link = card.querySelector('a[href*="product.html?id="]');
    if (!link) return null;
    try {
      const url = new URL(link.getAttribute("href"), window.location.origin);
      return url.searchParams.get("id");
    } catch {
      return null;
    }
  }

  function enhanceProductCards() {
    const cards = document.querySelectorAll(".product-card");
    cards.forEach((card) => {
      if (card.closest("#favorites-grid")) return;
      const productId = card.dataset.productId || extractIdFromCard(card);
      if (!productId || !PRODUCTS[productId]) return;
      card.dataset.productId = productId;

      if (!card.querySelector(".product-card__fav-btn")) {
        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.className = "product-card__fav-btn";
        favBtn.dataset.favId = productId;
        favBtn.addEventListener("click", () => toggleFavorite(productId));
        card.prepend(favBtn);
      }

      const actions = card.querySelector(".product-card__actions");
      if (actions && !actions.querySelector("[data-cart-id]")) {
        const quickOrderBtn = actions.querySelector(".product-card__button");
        if (quickOrderBtn) {
          quickOrderBtn.classList.remove("button--primary");
          quickOrderBtn.classList.add("button--secondary");
        }
        const cartBtn = document.createElement("button");
        cartBtn.type = "button";
        cartBtn.className = "button button--primary product-card__cart-btn";
        cartBtn.dataset.cartId = productId;
        cartBtn.textContent = "В корзину";
        cartBtn.addEventListener("click", () => addToCart(productId, 1));
        actions.appendChild(cartBtn);
      }
    });
  }

  function enhanceProductDetailPage() {
    const actions = document.querySelector(".product-info__actions");
    if (!actions) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id") || "rtx-4070-super";
    if (!PRODUCTS[productId]) return;

    const orderBtn = document.getElementById("product-order-button");
    if (orderBtn) {
      orderBtn.classList.remove("button--primary");
      orderBtn.classList.add("button--secondary");
    }

    if (!actions.querySelector("[data-cart-id]")) {
      const cartBtn = document.createElement("button");
      cartBtn.type = "button";
      cartBtn.className = "button button--primary";
      cartBtn.dataset.cartId = productId;
      cartBtn.textContent = "В корзину";
      cartBtn.addEventListener("click", () => addToCart(productId, 1));
      actions.prepend(cartBtn);
    }

    if (!actions.querySelector("[data-fav-detail-id]")) {
      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "button button--secondary";
      favBtn.dataset.favDetailId = productId;
      favBtn.addEventListener("click", () => toggleFavorite(productId));
      actions.appendChild(favBtn);
    }
  }

  function syncProductButtonsState() {
    const favs = new Set(getFavorites());
    const cart = getCart();
    const cartMap = new Map(cart.map((item) => [item.id, item.qty]));

    document.querySelectorAll("[data-fav-id]").forEach((btn) => {
      const id = btn.dataset.favId;
      const isFav = favs.has(id);
      const product = PRODUCTS[id];
      btn.classList.toggle("product-card__fav-btn--active", isFav);
      btn.setAttribute("aria-pressed", String(isFav));
      btn.setAttribute(
        "aria-label",
        `${isFav ? "Удалить из избранного" : "Добавить в избранное"}: ${
          product ? product.shortTitle : ""
        }`,
      );
      btn.innerHTML = getHeartSvg(isFav);
    });

    document.querySelectorAll("[data-fav-detail-id]").forEach((btn) => {
      const id = btn.dataset.favDetailId;
      const isFav = favs.has(id);
      btn.classList.toggle("button--fav-active", isFav);
      btn.setAttribute("aria-pressed", String(isFav));
      btn.textContent = isFav ? "♥ В избранном" : "♡ В избранное";
    });

    document.querySelectorAll("[data-cart-id]").forEach((btn) => {
      const id = btn.dataset.cartId;
      const qty = cartMap.get(id) || 0;
      btn.classList.toggle("button--in-cart", qty > 0);
      btn.textContent = qty > 0 ? `В корзине (${qty}) +1` : "В корзину";
    });
  }

  // ---------- Валидация форм ----------

  function clearFieldErrors(form) {
    form
      .querySelectorAll(".order-form__error[data-field-error]")
      .forEach((el) => {
        el.remove();
      });
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
  }

  function setFieldError(input, message) {
    input.setAttribute("aria-invalid", "true");
    const err = document.createElement("small");
    err.className = "order-form__error";
    err.dataset.fieldError = "true";
    err.textContent = message;
    const container = input.closest(".order-form__field, .form-field");
    if (container) {
      container.appendChild(err);
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 12;
  }

  // ---------- Авторизация (login.html) ----------

  function initLoginPage() {
    const form = document.getElementById("login-form");
    if (!form) return;

    const demoBtn = document.getElementById("demo-login-btn");
    const formError = document.getElementById("login-form-error");

    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        setCurrentUser(DEMO_USER);
        window.location.href = "account.html";
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFieldErrors(form);
      if (formError) formError.hidden = true;

      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      let hasError = false;
      if (!isValidEmail(email)) {
        setFieldError(emailInput, "Введите корректный E-mail");
        hasError = true;
      }
      if (!password) {
        setFieldError(passwordInput, "Введите пароль");
        hasError = true;
      }
      if (hasError) return;

      const users = readStorage(STORAGE_KEYS.USERS, []);
      const found = users.find(
        (u) => u.email.toLowerCase() === email && u.password === password,
      );

      if (!found) {
        if (formError) {
          formError.textContent =
            "Неверный E-mail или пароль. Проверьте данные или нажмите «Демо-вход».";
          formError.hidden = false;
        }
        return;
      }

      setCurrentUser(found);
      window.location.href = "account.html";
    });
  }

  // ---------- Регистрация (register.html) ----------

  function initRegisterPage() {
    const form = document.getElementById("register-form");
    if (!form) return;

    const formError = document.getElementById("register-form-error");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFieldErrors(form);
      if (formError) formError.hidden = true;

      const nameInput = document.getElementById("reg-name");
      const emailInput = document.getElementById("reg-email");
      const phoneInput = document.getElementById("reg-phone");
      const passInput = document.getElementById("reg-password");
      const confirmInput = document.getElementById("reg-password-confirm");
      const agreementInput = document.getElementById("reg-agreement");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();
      const phone = phoneInput.value.trim();
      const password = passInput.value;
      const confirm = confirmInput.value;

      let hasError = false;
      if (name.length < 2) {
        setFieldError(nameInput, "Укажите имя (минимум 2 символа)");
        hasError = true;
      }
      if (!isValidEmail(email)) {
        setFieldError(emailInput, "Введите корректный E-mail");
        hasError = true;
      }
      if (!isValidPhone(phone)) {
        setFieldError(phoneInput, "Введите корректный номер телефона");
        hasError = true;
      }
      if (password.length < 6) {
        setFieldError(passInput, "Пароль должен содержать не менее 6 символов");
        hasError = true;
      }
      if (password !== confirm) {
        setFieldError(confirmInput, "Пароли не совпадают");
        hasError = true;
      }
      if (!agreementInput.checked) {
        setFieldError(
          agreementInput,
          "Необходимо согласие на обработку персональных данных",
        );
        hasError = true;
      }
      if (hasError) return;

      const users = readStorage(STORAGE_KEYS.USERS, []);
      if (users.some((u) => u.email.toLowerCase() === email)) {
        if (formError) {
          formError.textContent =
            "Пользователь с таким E-mail уже зарегистрирован.";
          formError.hidden = false;
        }
        return;
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        phone,
        password,
        delivery: "pickup",
        address: "",
      };

      users.push(newUser);
      writeStorage(STORAGE_KEYS.USERS, users);
      setCurrentUser(newUser);
      window.location.href = "account.html";
    });
  }

  // ---------- Личный кабинет (account.html) ----------

  function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase() || "HS";
  }

  function initAccountPage() {
    const guestSection = document.getElementById("account-guest");
    const contentSection = document.getElementById("account-content");
    if (!guestSection || !contentSection) return;

    const demoBtn = document.getElementById("account-demo-btn");
    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        setCurrentUser(DEMO_USER);
        renderAccountView();
      });
    }

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        setCurrentUser(null);
        renderAccountView();
      });
    }

    const profileForm = document.getElementById("profile-form");
    const profileSuccess = document.getElementById("profile-success");
    if (profileForm) {
      profileForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearFieldErrors(profileForm);
        if (profileSuccess) profileSuccess.hidden = true;

        const currentUser = getCurrentUser();
        if (!currentUser) return;

        const nameInput = document.getElementById("profile-name");
        const emailInput = document.getElementById("profile-email");
        const phoneInput = document.getElementById("profile-phone");
        const deliveryInput = document.getElementById("profile-delivery");
        const addressInput = document.getElementById("profile-address");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim().toLowerCase();
        const phone = phoneInput.value.trim();

        let hasError = false;
        if (name.length < 2) {
          setFieldError(nameInput, "Укажите корректное имя");
          hasError = true;
        }
        if (!isValidEmail(email)) {
          setFieldError(emailInput, "Введите корректный E-mail");
          hasError = true;
        }
        if (!isValidPhone(phone)) {
          setFieldError(phoneInput, "Введите корректный телефон");
          hasError = true;
        }
        if (hasError) return;

        const updatedUser = {
          ...currentUser,
          name,
          email,
          phone,
          delivery: deliveryInput.value,
          address: addressInput.value.trim(),
        };

        const users = readStorage(STORAGE_KEYS.USERS, []);
        const idx = users.findIndex((u) => u.id === currentUser.id);
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...updatedUser };
          writeStorage(STORAGE_KEYS.USERS, users);
        }

        setCurrentUser(updatedUser);
        renderAccountHeader(updatedUser);

        if (profileSuccess) {
          profileSuccess.textContent = "Данные профиля успешно сохранены.";
          profileSuccess.hidden = false;
        }
      });
    }

    function renderAccountHeader(user) {
      document.getElementById("account-avatar").textContent = getInitials(
        user.name,
      );
      document.getElementById("account-user-name").textContent = user.name;
      document.getElementById("account-user-meta").textContent =
        `${user.email} · ${user.phone}`;
    }

    function renderAccountView() {
      const user = getCurrentUser();
      if (!user) {
        guestSection.hidden = false;
        contentSection.hidden = true;
        return;
      }

      guestSection.hidden = true;
      contentSection.hidden = false;
      renderAccountHeader(user);

      document.getElementById("profile-name").value = user.name || "";
      document.getElementById("profile-email").value = user.email || "";
      document.getElementById("profile-phone").value = user.phone || "";
      document.getElementById("profile-delivery").value =
        user.delivery || "pickup";
      document.getElementById("profile-address").value = user.address || "";

      const allOrders = readStorage(STORAGE_KEYS.ORDERS, []);
      const userOrders = allOrders.filter(
        (order) =>
          !order.userEmail ||
          order.userEmail.toLowerCase() === user.email.toLowerCase(),
      );

      document.getElementById("account-orders-count").textContent = String(
        userOrders.length,
      );
      document.getElementById("account-fav-count").textContent = String(
        getFavorites().length,
      );
      document.getElementById("account-cart-count").textContent =
        String(getCartTotalQty());

      const ordersContainer = document.getElementById("account-orders-list");
      if (!userOrders.length) {
        ordersContainer.innerHTML = `
          <div class="catalog-empty">
            <p>У вас пока нет оформленных заказов.</p>
            <a class="button button--primary" href="catalog.html">Перейти в каталог</a>
          </div>
        `;
        return;
      }

      ordersContainer.innerHTML = userOrders
        .slice()
        .reverse()
        .map(
          (order) => `
          <article class="order-history-card">
            <div class="order-history-card__top">
              <div>
                <span class="order-history-card__id">Заказ #${escapeHtml(
                  order.id,
                )}</span>
                <span class="order-history-card__date"> от ${escapeHtml(
                  order.date,
                )}</span>
              </div>
              <span class="order-status-badge ${
                order.statusDone ? "order-status-badge--done" : ""
              }">
                ${escapeHtml(order.status)}
              </span>
            </div>
            <ul class="order-history-card__items">
              ${order.items
                .map(
                  (item) => `
                <li>
                  ${escapeHtml(item.title)} × ${item.qty} — <strong>${formatPrice(
                    item.price * item.qty,
                  )}</strong>
                </li>
              `,
                )
                .join("")}
            </ul>
            <div class="order-history-card__footer">
              <span>${escapeHtml(order.deliveryLabel)}</span>
              <strong>Итого: ${formatPrice(order.total)}</strong>
            </div>
          </article>
        `,
        )
        .join("");
    }

    renderAccountView();
  }

  // ---------- Избранное (favorites.html) ----------

  function initFavoritesPage() {
    const grid = document.getElementById("favorites-grid");
    const emptyEl = document.getElementById("favorites-empty");
    const infoEl = document.getElementById("favorites-info");
    const actionsEl = document.getElementById("favorites-actions");
    const clearBtn = document.getElementById("favorites-clear-btn");
    const addAllBtn = document.getElementById("favorites-add-all-btn");

    if (!grid) return;

    function renderFavorites() {
      const favIds = getFavorites();
      infoEl.textContent = `Товаров в избранном: ${favIds.length}`;

      if (!favIds.length) {
        grid.innerHTML = "";
        grid.hidden = true;
        emptyEl.hidden = false;
        actionsEl.hidden = true;
        return;
      }

      grid.hidden = false;
      emptyEl.hidden = true;
      actionsEl.hidden = false;

      const cartMap = new Map(getCart().map((i) => [i.id, i.qty]));

      grid.innerHTML = favIds
        .map((id) => {
          const p = PRODUCTS[id];
          const inCartQty = cartMap.get(id) || 0;
          return `
            <article class="product-card ${escapeHtml(
              p.badgeClass,
            )}" data-product-id="${escapeHtml(p.id)}">
              <button
                type="button"
                class="product-card__fav-btn product-card__fav-btn--active"
                data-fav-remove="${escapeHtml(p.id)}"
                aria-pressed="true"
                aria-label="Удалить из избранного: ${escapeHtml(p.shortTitle)}"
              >
                ${getHeartSvg(true)}
              </button>
              ${
                p.badge
                  ? `<span class="product-card__badge">${escapeHtml(
                      p.badge,
                    )}</span>`
                  : ""
              }
              <div class="product-card__image-wrap">
                <img
                  class="product-card__image"
                  src="${escapeHtml(p.image)}"
                  width="320"
                  height="200"
                  alt="${escapeHtml(p.title)}"
                />
              </div>
              <div class="product-card__meta">
                <span class="product-card__rating">${escapeHtml(
                  p.category,
                )}</span>
                <span class="product-card__status">В наличии</span>
              </div>
              <h2 class="product-card__title">${escapeHtml(p.shortTitle)}</h2>
              <p class="product-card__price">
                ${formatPrice(p.price)}
                ${
                  p.oldPrice
                    ? `<del class="product-card__old-price">${formatPrice(
                        p.oldPrice,
                      )}</del>`
                    : ""
                }
              </p>
              <div class="product-card__actions">
                <a class="button button--secondary" href="product.html?id=${encodeURIComponent(
                  p.id,
                )}">
                  Подробнее
                </a>
                <button
                  class="button button--secondary"
                  type="button"
                  data-fav-remove="${escapeHtml(p.id)}"
                >
                  Удалить
                </button>
                <button
                  class="button button--primary product-card__cart-btn ${
                    inCartQty > 0 ? "button--in-cart" : ""
                  }"
                  type="button"
                  data-fav-cart="${escapeHtml(p.id)}"
                >
                  ${inCartQty > 0 ? `В корзине (${inCartQty}) +1` : "В корзину"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-fav-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.favRemove;
          const updated = getFavorites().filter((favId) => favId !== id);
          writeStorage(STORAGE_KEYS.FAVORITES, updated);
          updateHeaderUI();
          renderFavorites();
        });
      });

      grid.querySelectorAll("[data-fav-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          addToCart(btn.dataset.favCart, 1);
          renderFavorites();
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        writeStorage(STORAGE_KEYS.FAVORITES, []);
        updateHeaderUI();
        renderFavorites();
      });
    }

    if (addAllBtn) {
      addAllBtn.addEventListener("click", () => {
        const favIds = getFavorites();
        const cart = getCart();
        favIds.forEach((id) => {
          const existing = cart.find((item) => item.id === id);
          if (existing) {
            existing.qty += 1;
          } else {
            cart.push({ id, qty: 1 });
          }
        });
        saveCart(cart);
        renderFavorites();
        showToast(
          "Все избранные товары добавлены в корзину",
          "cart.html",
          "Открыть",
        );
      });
    }

    renderFavorites();
  }

  // ---------- Корзина с подсчётом цены (cart.html) ----------

  function initCartPage() {
    const layoutEl = document.getElementById("cart-layout");
    const itemsListEl = document.getElementById("cart-items-list");
    const emptyEl = document.getElementById("cart-empty");
    const infoEl = document.getElementById("cart-info");
    const clearBtn = document.getElementById("cart-clear-btn");
    const successEl = document.getElementById("cart-success-message");

    if (!layoutEl || !itemsListEl) return;

    const promoInput = document.getElementById("cart-promo-input");
    const promoApplyBtn = document.getElementById("cart-promo-apply");
    const promoStatusEl = document.getElementById("cart-promo-status");

    const nameInput = document.getElementById("cart-customer-name");
    const phoneInput = document.getElementById("cart-customer-phone");
    const checkoutForm = document.getElementById("cart-checkout-form");

    let activePromo = readStorage(STORAGE_KEYS.PROMO, "");
    if (activePromo && promoInput) {
      promoInput.value = activePromo;
    }

    const user = getCurrentUser();
    if (user) {
      if (nameInput && !nameInput.value) nameInput.value = user.name || "";
      if (phoneInput && !phoneInput.value) phoneInput.value = user.phone || "";
      if (user.delivery) {
        const radio = document.querySelector(
          `input[name="cart-delivery"][value="${user.delivery}"]`,
        );
        if (radio) radio.checked = true;
      }
    }

    function getSelectedDelivery() {
      const checked = document.querySelector(
        'input[name="cart-delivery"]:checked',
      );
      return checked ? checked.value : "pickup";
    }

    function calculateTotals(cart) {
      let basePriceSum = 0;
      let currentSum = 0;
      let totalCount = 0;

      cart.forEach((entry) => {
        const p = PRODUCTS[entry.id];
        if (!p) return;
        const baseUnit = p.oldPrice || p.price;
        basePriceSum += baseUnit * entry.qty;
        currentSum += p.price * entry.qty;
        totalCount += entry.qty;
      });

      const catalogDiscount = Math.max(0, basePriceSum - currentSum);

      let promoDiscount = 0;
      const promoRule = PROMO_CODES[activePromo];
      if (promoRule && currentSum > 0) {
        promoDiscount =
          promoRule.type === "percent"
            ? Math.round((currentSum * promoRule.value) / 100)
            : Math.min(currentSum, promoRule.value);
      }

      const afterDiscounts = Math.max(0, currentSum - promoDiscount);
      const deliveryType = getSelectedDelivery();
      let deliveryCost = 0;
      if (deliveryType === "courier") {
        deliveryCost = afterDiscounts >= 50000 ? 0 : 450;
      } else if (deliveryType === "cdek") {
        deliveryCost = 350;
      }

      return {
        totalCount,
        basePriceSum,
        catalogDiscount,
        promoDiscount,
        deliveryCost,
        deliveryType,
        total: afterDiscounts + deliveryCost,
      };
    }

    function updateSummary(cart) {
      const totals = calculateTotals(cart);
      const word = pluralize(totals.totalCount, "товар", "товара", "товаров");

      document.getElementById("cart-summary-items-label").textContent =
        `Товары (${totals.totalCount} шт.)`;
      document.getElementById("cart-summary-base").textContent = formatPrice(
        totals.basePriceSum,
      );

      const discountRow = document.getElementById("cart-summary-discount-row");
      if (totals.catalogDiscount > 0) {
        discountRow.hidden = false;
        document.getElementById("cart-summary-discount").textContent =
          `-${formatPrice(totals.catalogDiscount)}`;
      } else {
        discountRow.hidden = true;
      }

      const promoRow = document.getElementById("cart-summary-promo-row");
      if (totals.promoDiscount > 0 && activePromo) {
        promoRow.hidden = false;
        document.getElementById("cart-promo-name").textContent = activePromo;
        document.getElementById("cart-summary-promo").textContent =
          `-${formatPrice(totals.promoDiscount)}`;
      } else {
        promoRow.hidden = true;
      }

      document.getElementById("cart-summary-delivery").textContent =
        totals.deliveryCost === 0
          ? "Бесплатно"
          : formatPrice(totals.deliveryCost);
      document.getElementById("cart-summary-total").textContent = formatPrice(
        totals.total,
      );

      infoEl.textContent = `${totals.totalCount} ${word} в корзине на сумму ${formatPrice(
        totals.total,
      )}`;
    }

    function renderCart() {
      const cart = getCart();
      const favs = new Set(getFavorites());

      if (!cart.length) {
        layoutEl.hidden = true;
        clearBtn.hidden = true;
        emptyEl.hidden = false;
        infoEl.textContent = "Товаров в корзине: 0";
        return;
      }

      layoutEl.hidden = false;
      clearBtn.hidden = false;
      emptyEl.hidden = true;

      itemsListEl.innerHTML = cart
        .map((entry) => {
          const p = PRODUCTS[entry.id];
          const subtotal = p.price * entry.qty;
          const oldSubtotal = p.oldPrice ? p.oldPrice * entry.qty : null;
          const isFav = favs.has(p.id);

          return `
            <article class="cart-item" data-cart-row="${escapeHtml(p.id)}">
              <a class="cart-item__image-link" href="product.html?id=${encodeURIComponent(
                p.id,
              )}">
                <img
                  class="cart-item__image"
                  src="${escapeHtml(p.image)}"
                  width="96"
                  height="96"
                  alt="${escapeHtml(p.shortTitle)}"
                />
              </a>

              <div class="cart-item__info">
                <span class="cart-item__category">${escapeHtml(
                  p.category,
                )} · В наличии в пав. B2-114</span>
                <a class="cart-item__title" href="product.html?id=${encodeURIComponent(
                  p.id,
                )}">
                  ${escapeHtml(p.title)}
                </a>
                <span class="cart-item__unit-price">
                  ${formatPrice(p.price)} / шт.
                </span>
              </div>

              <div class="cart-item__controls">
                <div class="cart-item__subtotal">
                  ${formatPrice(subtotal)}
                  ${
                    oldSubtotal
                      ? `<span class="cart-item__old-subtotal">${formatPrice(
                          oldSubtotal,
                        )}</span>`
                      : ""
                  }
                </div>

                <div class="cart-qty" role="group" aria-label="Количество: ${escapeHtml(
                  p.shortTitle,
                )}">
                  <button
                    class="cart-qty__btn"
                    type="button"
                    data-qty-dec="${escapeHtml(p.id)}"
                    aria-label="Уменьшить количество"
                    ${entry.qty <= 1 ? "disabled" : ""}
                  >
                    −
                  </button>
                  <span class="cart-qty__value">${entry.qty}</span>
                  <button
                    class="cart-qty__btn"
                    type="button"
                    data-qty-inc="${escapeHtml(p.id)}"
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>

                <div class="cart-item__remove-links">
                  <button
                    class="cart-item__link-btn"
                    type="button"
                    data-cart-fav="${escapeHtml(p.id)}"
                  >
                    ${isFav ? "В избранном" : "В избранное"}
                  </button>
                  <button
                    class="cart-item__link-btn"
                    type="button"
                    data-cart-remove="${escapeHtml(p.id)}"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      itemsListEl.querySelectorAll("[data-qty-dec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          updateCartQty(btn.dataset.qtyDec, -1);
          renderCart();
        });
      });

      itemsListEl.querySelectorAll("[data-qty-inc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          updateCartQty(btn.dataset.qtyInc, 1);
          renderCart();
        });
      });

      itemsListEl.querySelectorAll("[data-cart-remove]").forEach((btn) => {
        btn.addEventListener("click", () => {
          removeFromCart(btn.dataset.cartRemove);
          renderCart();
        });
      });

      itemsListEl.querySelectorAll("[data-cart-fav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleFavorite(btn.dataset.cartFav);
          renderCart();
        });
      });

      updateSummary(cart);
    }

    document
      .querySelectorAll('input[name="cart-delivery"]')
      .forEach((radio) => {
        radio.addEventListener("change", () => updateSummary(getCart()));
      });

    if (promoApplyBtn && promoInput) {
      promoApplyBtn.addEventListener("click", () => {
        const code = promoInput.value.trim().toUpperCase();
        promoStatusEl.classList.remove("cart-promo__ok");

        if (!code) {
          activePromo = "";
          localStorage.removeItem(STORAGE_KEYS.PROMO);
          promoStatusEl.hidden = true;
          updateSummary(getCart());
          return;
        }

        if (PROMO_CODES[code]) {
          activePromo = code;
          writeStorage(STORAGE_KEYS.PROMO, code);
          promoStatusEl.textContent = `Промокод ${code} применён (${PROMO_CODES[code].label})`;
          promoStatusEl.classList.add("cart-promo__ok");
          promoStatusEl.hidden = false;
        } else {
          activePromo = "";
          localStorage.removeItem(STORAGE_KEYS.PROMO);
          promoStatusEl.textContent =
            "Промокод не найден. Попробуйте GORBUSHKA5";
          promoStatusEl.hidden = false;
        }
        updateSummary(getCart());
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCart([]);
        if (successEl) successEl.hidden = true;
        renderCart();
      });
    }

    if (checkoutForm) {
      checkoutForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearFieldErrors(checkoutForm);

        const cart = getCart();
        if (!cart.length) return;

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();

        let hasError = false;
        if (name.length < 2) {
          setFieldError(nameInput, "Введите ваше имя");
          hasError = true;
        }
        if (!isValidPhone(phone)) {
          setFieldError(phoneInput, "Введите корректный телефон");
          hasError = true;
        }
        if (hasError) return;

        const totals = calculateTotals(cart);
        const deliveryLabels = {
          pickup: "Самовывоз в ТЦ «Горбушкин Двор» (пав. B2-114)",
          courier: "Курьерская доставка по Москве",
          cdek: "Доставка СДЭК по России",
        };

        const currentUser = getCurrentUser();
        const orderId = `HS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const newOrder = {
          id: orderId,
          userEmail: currentUser ? currentUser.email : "",
          customerName: name,
          customerPhone: phone,
          date: new Date().toISOString().slice(0, 10),
          status: "Оформлен (ожидает подтверждения)",
          statusDone: false,
          deliveryLabel:
            deliveryLabels[totals.deliveryType] || deliveryLabels.pickup,
          items: cart.map((entry) => ({
            id: entry.id,
            title: PRODUCTS[entry.id].shortTitle,
            qty: entry.qty,
            price: PRODUCTS[entry.id].price,
          })),
          total: totals.total,
        };

        const orders = readStorage(STORAGE_KEYS.ORDERS, []);
        orders.push(newOrder);
        writeStorage(STORAGE_KEYS.ORDERS, orders);

        activePromo = "";
        localStorage.removeItem(STORAGE_KEYS.PROMO);
        saveCart([]);
        renderCart();

        if (successEl) {
          successEl.innerHTML = `
            Заказ <strong>#${escapeHtml(
              orderId,
            )}</strong> на сумму <strong>${formatPrice(
              totals.total,
            )}</strong> успешно оформлен! Мы свяжемся с вами по номеру ${escapeHtml(
              phone,
            )}.
            ${
              currentUser
                ? 'Заказ сохранён в <a href="account.html">личном кабинете</a>.'
                : ""
            }
          `;
          successEl.hidden = false;
        }
      });
    }

    renderCart();
  }

  // ---------- Автоподстановка профиля на order.html ----------

  function prefillOrderPage() {
    const orderForm = document.getElementById("order-form");
    if (!orderForm) return;
    const user = getCurrentUser();
    if (!user) return;

    const nameEl = document.getElementById("order-name");
    const emailEl = document.getElementById("order-email");
    const phoneEl = document.getElementById("order-phone");

    if (nameEl && !nameEl.value) nameEl.value = user.name || "";
    if (emailEl && !emailEl.value) emailEl.value = user.email || "";
    if (phoneEl && !phoneEl.value) phoneEl.value = user.phone || "";
  }

  // ---------- Инициализация ----------

  document.addEventListener("DOMContentLoaded", () => {
    ensureDemoUserSeeded();
    updateHeaderUI();
    enhanceProductCards();
    enhanceProductDetailPage();
    syncProductButtonsState();

    initLoginPage();
    initRegisterPage();
    initAccountPage();
    initFavoritesPage();
    initCartPage();
    prefillOrderPage();
  });
})();
