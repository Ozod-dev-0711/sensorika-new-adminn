  const submitBtn = document.getElementById("submitBtn");
  const msgEl     = document.getElementById("msg");
  const parolEl   = document.getElementById("s-parol");

  document.getElementById("pwToggle").onclick = () => {
    const show = parolEl.type === "password";
    parolEl.type = show ? "text" : "password";
    document.getElementById("pwToggle").innerHTML = show
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  };

  function doLogin() {
    const login = document.getElementById("s-login").value.trim();
    const parol = parolEl.value.trim();
    if (!login || !parol) { msgEl.textContent = "❌ Login va parol to'ldirilishi shart!"; msgEl.className = "msg error"; return; }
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
    setTimeout(() => { renderAuth(); showPage("home"); }, 900);
  }

  submitBtn.onclick = doLogin;
  ["s-login","s-parol"].forEach(id => document.getElementById(id).onkeydown = e => { if(e.key==="Enter") doLogin(); });
