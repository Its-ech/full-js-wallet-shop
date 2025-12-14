// ================== 📦 بارگذاری اولیه داشبورد ==================
document.addEventListener("DOMContentLoaded", () => {
  const userDashboard = document.getElementById("userDashboard");
  const dashboardMenu = document.querySelector(".dashboard-menu");
  const toggle = document.getElementById("dashboardToggle");
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser && userDashboard) {
    userDashboard.style.display = "block";
  }

  if (toggle && dashboardMenu) {
    toggle.addEventListener("click", () => {
      dashboardMenu.classList.toggle("show");
    });
  }

  const dashboardLinks = document.querySelectorAll(".dashboard-menu li a");
  dashboardLinks.forEach((link) => {
    if (!link.classList.contains("modified")) {
      const icon = link.querySelector("i");
      const text = link.textContent.trim();
      const iconHTML = icon ? icon.outerHTML : '<i class="fas fa-circle"></i>';
      link.innerHTML = `${iconHTML} <span>${text}</span>`;
      link.classList.add("dashboard-link", "modified");
    }
  });
});

// ================== 👤 اطلاعات کاربر ==================
document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = localStorage.getItem("loggedInUser");
  if (loggedInUser) {
    const userData = JSON.parse(loggedInUser);
    document.getElementById("userName").textContent = userData.fullName || "نام وارد نشده";
    document.getElementById("userEmail").textContent = userData.email || "ایمیل وارد نشده";
    document.getElementById("userPhone").textContent = userData.phone || "شماره وارد نشده";
  }
});

// ================== 🚪 خروج از حساب ==================
document.addEventListener("DOMContentLoaded", () => {
  const logoutLink = document.querySelector('.dashboard-link[href="#"] i.fa-sign-out-alt')?.parentElement;
  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("loggedInUser");
      window.location.href = "login.html";
    });
  }
});

// ================== ⚙️ تنظیمات کاربری و تغییر رمز ==================
document.addEventListener("DOMContentLoaded", () => {
  const saveUserInfoBtn = document.getElementById("saveUserInfo");
  const editFullName = document.getElementById("editFullName");
  const editPhone = document.getElementById("editPhone");

  if (saveUserInfoBtn) {
    saveUserInfoBtn.addEventListener("click", () => {
      const name = editFullName.value.trim();
      const phone = editPhone.value.trim();
      if (!name || !phone) {
        alert("لطفا هر دو فیلد را پر کنید.");
        return;
      }
      localStorage.setItem("userFullName", name);
      localStorage.setItem("userPhone", phone);
      alert("اطلاعات با موفقیت ذخیره شد ✅");
    });

    editFullName.value = localStorage.getItem("userFullName") || "";
    editPhone.value = localStorage.getItem("userPhone") || "";
  }

  const savePasswordBtn = document.getElementById("savePassword");
  if (savePasswordBtn) {
    savePasswordBtn.addEventListener("click", () => {
      const newPassword = document.getElementById("newPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      if (newPassword !== confirmPassword) {
        alert("رمزها یکسان نیستند!");
        return;
      }

      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      let users = JSON.parse(localStorage.getItem("users")) || [];

      users = users.map(user => {
        if (user.username === loggedInUser.username) {
          return { ...user, password: newPassword };
        }
        return user;
      });

      localStorage.setItem("users", JSON.stringify(users));
      loggedInUser.password = newPassword;
      localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
      alert("رمز جدید با موفقیت ذخیره شد!");
    });
  }
});

// ================== 🎨 مدیریت تم‌ها ==================
document.addEventListener("DOMContentLoaded", () => {
  const darkModeToggle = document.getElementById("darkModeToggle");
  const seaThemeToggle = document.getElementById("seaThemeToggle");
  const themeLink = document.getElementById("theme-style");
  const dashboardLink = document.getElementById("dashboard-style");

  const applyTheme = (theme) => {
    switch (theme) {
      case "dark":
        themeLink.href = "css/dark-theme.css";
        dashboardLink.href = "css/dark-theme.css";
        darkModeToggle.checked = true;
        seaThemeToggle.checked = false;
        break;
      case "sea":
        themeLink.href = "css/sea-theme.css";
        dashboardLink.href = "css/sea-theme.css";
        seaThemeToggle.checked = true;
        darkModeToggle.checked = false;
        break;
      default:
        themeLink.href = "css/styles.css";
        dashboardLink.href = "css/dashboard.css";
        darkModeToggle.checked = false;
        seaThemeToggle.checked = false;
    }
  };

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme);

  if (darkModeToggle && seaThemeToggle) {
    darkModeToggle.addEventListener("change", () => {
      if (darkModeToggle.checked) {
        applyTheme("dark");
        localStorage.setItem("theme", "dark");
      } else {
        applyTheme("default");
        localStorage.setItem("theme", "default");
      }
    });

    seaThemeToggle.addEventListener("change", () => {
      if (seaThemeToggle.checked) {
        applyTheme("sea");
        localStorage.setItem("theme", "sea");
      } else {
        applyTheme("default");
        localStorage.setItem("theme", "default");
      }
    });
  }
});

// ================== 💰 کیف پول و تراکنش‌ها ==================
document.addEventListener("DOMContentLoaded", () => {
  const walletBalanceEl = document.getElementById("walletBalance");
  const chargeBtn = document.getElementById("chargeWalletBtn");
  const withdrawBtn = document.getElementById("withdrawWalletBtn");
  const chargeBox = document.getElementById("chargeBox");
  const withdrawBox = document.getElementById("withdrawBox");
  const confirmCharge = document.getElementById("confirmCharge");
  const confirmWithdraw = document.getElementById("confirmWithdraw");
  const chargeInput = document.getElementById("chargeInput");
  const withdrawInput = document.getElementById("withdrawInput");

  // مقدار اولیه
  let balance = parseInt(localStorage.getItem("walletBalance")) || 0;
  walletBalanceEl.textContent = `${balance} تومان`;

  // دریافت تراکنش‌ها
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  // نمایش باکس‌ها
  chargeBtn.addEventListener("click", () => {
    chargeBox.classList.toggle("hidden");
    withdrawBox.classList.add("hidden");
  });

  withdrawBtn.addEventListener("click", () => {
    withdrawBox.classList.toggle("hidden");
    chargeBox.classList.add("hidden");
  });

  // شارژ
  confirmCharge.addEventListener("click", () => {
    const amount = parseInt(chargeInput.value);
    if (!isNaN(amount) && amount > 0) {
      balance += amount;
      localStorage.setItem("walletBalance", balance);
      walletBalanceEl.textContent = `${balance} تومان`;

      // ثبت تراکنش
      transactions.push({
        type: "شارژ",
        amount: amount,
        date: new Date().toLocaleString("fa-IR")
      });
      localStorage.setItem("transactions", JSON.stringify(transactions));

      chargeInput.value = "";
      chargeBox.classList.add("hidden");
    }
  });

  // برداشت
  confirmWithdraw.addEventListener("click", () => {
    const amount = parseInt(withdrawInput.value);
    if (!isNaN(amount) && amount > 0 && amount <= balance) {
      balance -= amount;
      localStorage.setItem("walletBalance", balance);
      walletBalanceEl.textContent = `${balance} تومان`;

      // ثبت تراکنش
      transactions.push({
        type: "برداشت",
        amount: amount,
        date: new Date().toLocaleString("fa-IR")
      });
      localStorage.setItem("transactions", JSON.stringify(transactions));

      withdrawInput.value = "";
      withdrawBox.classList.add("hidden");
    }
  });
});
// تراکنش ها 
document.addEventListener("DOMContentLoaded", () => {
  const transactionList = JSON.parse(localStorage.getItem("transactions")) || [];
  const tableBody = document.createElement("tbody");

  transactionList.forEach(tx => {
    const row = document.createElement("tr");

    const typeCell = document.createElement("td");
    typeCell.textContent = tx.type;

    const amountCell = document.createElement("td");
    amountCell.textContent = `${tx.amount} تومان`;

    const dateCell = document.createElement("td");
    dateCell.textContent = tx.date;

    row.appendChild(typeCell);
    row.appendChild(amountCell);
    row.appendChild(dateCell);

    tableBody.appendChild(row);
  });

  const table = document.querySelector("table");
  table.appendChild(tableBody);
});
