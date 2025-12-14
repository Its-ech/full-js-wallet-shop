// ذخیره کاربر جدید
function saveUser(user) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

// دریافت لیست کاربران
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// بررسی ورود
function login(username, password) {
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  return user || null;
}

// ثبت‌نام
if (window.location.pathname.includes("register.html")) {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const fullName = form.querySelector('input[placeholder="نام کامل"]').value;
      const email = form.querySelector('input[type="email"]').value;
      const phone = form.querySelector('input[type="tel"]').value;
      const username = form.querySelector('input[placeholder=" نام کاربری"]').value;
      const password = form.querySelector('input[type="password"]').value;

      const user = { fullName, email, phone, username, password };
      saveUser(user);
      alert("ثبت‌نام با موفقیت انجام شد! حالا وارد شوید");
      window.location.href = "login.html";
    });
  });
}

// ورود
if (window.location.pathname.includes("login.html")) {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = form.querySelector('input[type="text"]').value;
      const password = form.querySelector('input[type="password"]').value;

      const user = login(username, password);
      if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert("خوش آمدید");
        window.location.href = "index.html";
      } else {
        alert("نام کاربری یا رمز عبور اشتباه است");
      }
    });
  });
}

// بررسی و تغییر لینک ورود/خروج + تنظیم تم
document.addEventListener("DOMContentLoaded", () => {
  // مدیریت وضعیت ورود/خروج
  const authLink = document.getElementById("auth-link");
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (authLink && user) {
    authLink.innerHTML = `<a href="#" id="logout-btn">خروج از حساب</a>`;
    document.getElementById("logout-btn").addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("loggedInUser");
      alert("از حساب کاربری خارج شدید");
      window.location.reload();
    });
  }

  // تم دریایی
  const seaThemeCheckbox = document.getElementById("seaThemeToggle");
  const themeLink = document.getElementById("theme-style");
  const dashboardLink = document.getElementById("dashboard-style");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "sea") {
    if (themeLink) themeLink.href = "css/sea-theme.css";
    if (dashboardLink) dashboardLink.href = "css/sea-theme.css";
    if (seaThemeCheckbox) seaThemeCheckbox.checked = true;
  }

  if (seaThemeCheckbox) {
    seaThemeCheckbox.addEventListener("change", () => {
      if (seaThemeCheckbox.checked) {
        themeLink.href = "css/sea-theme.css";
        dashboardLink.href = "css/sea-theme.css";
        localStorage.setItem("theme", "sea");
      } else {
        themeLink.href = "css/styles.css";
        dashboardLink.href = "css/dashboard.css";
        localStorage.setItem("theme", "default");
      }
    });
  }

  // تم دارک
  const darkThemeCheckbox = document.getElementById("darkModeToggle");
  if (savedTheme === "dark") {
    if (themeLink) themeLink.href = "css/dark-theme.css";
    if (dashboardLink) dashboardLink.href = "css/dark-theme.css";
    if (darkThemeCheckbox) darkThemeCheckbox.checked = true;
  }

  if (darkThemeCheckbox) {
    darkThemeCheckbox.addEventListener("change", () => {
      if (darkThemeCheckbox.checked) {
        themeLink.href = "css/dark-theme.css";
        dashboardLink.href = "css/dark-theme.css";
        localStorage.setItem("theme", "dark");
      } else {
        themeLink.href = "css/styles.css";
        dashboardLink.href = "css/dashboard.css";
        localStorage.setItem("theme", "default");
      }
    });
  }

  // فرم تماس با ما
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("userEmail").value;
      const message = document.getElementById("userMessage").value;

      if (email && message) {
        alert("پیام شما با موفقیت ارسال شد!");
        this.reset();
      } else {
        alert("لطفاً تمام فیلدها را پر کنید.");
      }
    });
  }

  // سبد خرید: افزودن محصول
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
      const title = button.dataset.title;
      const price = parseInt(button.dataset.price);
      const image = button.dataset.image;

      const newItem = { title, price, image };
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(newItem);
      localStorage.setItem("cart", JSON.stringify(cart));

      alert("محصول به سبد خرید اضافه شد ✅");
    });
  });

  // سبد خرید: نمایش آیتم‌ها
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const cartTable = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");

  function updateCartUI() {
    if (!cartTable || !totalPriceEl) return;
    
    cartTable.innerHTML = "";
    let totalPrice = 0;

    cartItems.forEach((item, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td><img src="${item.image}" width="50"></td>
        <td>${item.title}</td>
        <td>${item.price} تومان</td>
        <td><button class="remove-item" data-index="${index}">❌</button></td>
      `;

      cartTable.appendChild(row);
      totalPrice += item.price;
    });

    totalPriceEl.textContent = `${totalPrice} تومان`;

    // حذف آیتم از سبد خرید
    document.querySelectorAll(".remove-item").forEach(button => {
      button.addEventListener("click", function () {
        const index = this.dataset.index;
        cartItems.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cartItems));
        updateCartUI();
      });
    });
  }

  updateCartUI();
});
