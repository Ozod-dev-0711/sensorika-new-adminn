/* ══════════════════════════════════════
   PAGE SWITCH
══════════════════════════════════════ */
function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + name).classList.add("active");

  if (name === "signin") {
    document.getElementById("s-login").value = "";
    document.getElementById("s-parol").value = "";
    document.getElementById("msg").className = "msg";
    document.getElementById("submitBtn").disabled = false;
  }
}

/* ══════════════════════════════════════
   MAIN — DOMContentLoaded
══════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {

  /* ── Cards ── */
  const row = document.getElementById("cardsRow");

  Students.forEach(s => {
    const col = document.createElement("div");
    col.classList.add("col-12", "col-md-6", "col-xl-4");
    col.innerHTML = `
      <div class="card" style="max-width:600px;">
        <div class="row g-0">
          <div class="col-4">
            <img
              src="${s.rasm}"
              class="img-fluid rounded-start w-100"
              alt="${s.fio}"
              style="height:140px; object-fit:cover;"
              onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(s.fio)}&background=111e33&color=5b4dff&size=200'"
            >
          </div>
          <div class="col-8">
            <div class="card-body py-3">
              <p class="card-text mb-1">${s.major}</p>
              <h5 class="card-title mb-1">${s.fio}</h5>
              <p class="card-text mb-2">${s.group}</p>
              <small class="text-body-secondary">O'quvchi haqida →</small>
            </div>
          </div>
        </div>
      </div>`;
    row.appendChild(col);
  });

  /* ── Auth ── */
  const authArea = document.getElementById("authArea");

  function renderAuth() {
    const user = localStorage.getItem("sensorika-user");

    if (user) {
      authArea.innerHTML = `
        <div class="user-badge">
          <span class="uname">👤 ${user}</span>
          <button class="logout-btn" id="logoutBtn">Chiqish</button>
        </div>`;

      document.getElementById("logoutBtn").onclick = () => {
        localStorage.removeItem("sensorika-user");
        localStorage.removeItem("sensorika-pass");
        renderAuth();
        showPage("home");
      };
    } else {
      authArea.innerHTML = `<button class="bkir" id="loginBtn">Kirish</button>`;
      document.getElementById("loginBtn").onclick = () => showPage("signin");
    }
  }

  renderAuth();

  /* ── Sign In ── */
  const submitBtn = document.getElementById("submitBtn");
  const msgEl     = document.getElementById("msg");
  const parolEl   = document.getElementById("s-parol");

  // Password show/hide toggle
  document.getElementById("pwToggle").onclick = () => {
    const show = parolEl.type === "password";
    parolEl.type = show ? "text" : "password";
    document.getElementById("pwToggle").innerHTML = show
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
           <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
           <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
           <line x1="1" y1="1" x2="23" y2="23"/>
         </svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
           <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
           <circle cx="12" cy="12" r="3"/>
         </svg>`;
  };

  // Login logic
  function doLogin() {
    const login = document.getElementById("s-login").value.trim();
    const parol = parolEl.value.trim();

    if (!login || !parol) {
      msgEl.textContent = "❌ Login va parol to'ldirilishi shart!";
      msgEl.className = "msg error";
      return;
    }
    if (login !== "admin" || parol !== "123456") {
      msgEl.textContent = "❌ Login yoki parol noto'g'ri!";
      msgEl.className = "msg error";
      return;
    }

    localStorage.setItem("sensorika-user", login);
    localStorage.setItem("sensorika-pass", parol);
    msgEl.textContent = "✅ Muvaffaqiyatli kirildi!";
    msgEl.className = "msg success";
    submitBtn.disabled = true;

    setTimeout(() => {
      renderAuth();
      showPage("home");
    }, 900);
  }

  submitBtn.onclick = doLogin;
  ["s-login", "s-parol"].forEach(id =>
    document.getElementById(id).onkeydown = e => { if (e.key === "Enter") doLogin(); }
  );

  /* ── Dark / Light Theme ── */
  const html = document.documentElement;
  const btn  = document.getElementById("themeBtn");
  const ico  = document.getElementById("themeIco");

  const ICONS  = {
    dark:  "https://sensorika.academy/templates/academy/images/moon.png",
    light: "https://cdn-icons-png.flaticon.com/512/869/869869.png"
  };
  const COLORS = { dark: "#5b4dff", light: "#615b5b" };

  function applyTheme(t) {
    html.setAttribute("data-theme", t);
    localStorage.setItem("sensorika-theme", t);
    ico.src = ICONS[t];
    btn.style.background = COLORS[t];
  }

  applyTheme(localStorage.getItem("sensorika-theme") || "dark");
  btn.onclick = () =>
    applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
