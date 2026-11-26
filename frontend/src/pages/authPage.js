/**
 * Login / Register screen with two separate tabs.
 */
import { escapeHtml } from "../components/uiHelpers.js";
import { getLogoSvg } from "../components/illustrations.js";
import { api } from "../services/api.js";
import { setAuthSession } from "../services/authSession.js";

export function renderAuthPage({ onAuthenticated }) {
  const root = document.createElement("div");
  root.className = "auth-page";
  root.innerHTML = `
    <div class="auth-shell">
      <div class="auth-brand">
        <div class="brand-badge">${getLogoSvg()}</div>
        <h1>Blockwood Game Center</h1>
        <p>Sign in on your home network to play. Passwords are up to 8 characters.</p>
      </div>

      <div class="auth-card">
        <div class="auth-tabs" role="tablist" aria-label="Account">
          <button
            type="button"
            class="auth-tab active"
            role="tab"
            id="tab-login"
            data-tab="login"
            aria-selected="true"
            aria-controls="panel-login"
          >Login</button>
          <button
            type="button"
            class="auth-tab"
            role="tab"
            id="tab-register"
            data-tab="register"
            aria-selected="false"
            aria-controls="panel-register"
          >Register</button>
        </div>

        <p class="auth-error" data-error hidden></p>

        <div
          class="auth-panel active"
          role="tabpanel"
          id="panel-login"
          data-panel="login"
          aria-labelledby="tab-login"
        >
          <h2 class="auth-panel-title">Welcome back</h2>
          <p class="auth-panel-sub">Use your username and password to enter the Game Center.</p>
          <form class="auth-form" data-form="login">
            <label class="auth-label">Username
              <input class="auth-input" name="username" autocomplete="username" maxlength="24" required />
            </label>
            <label class="auth-label">Password
              <input class="auth-input" name="password" type="password" autocomplete="current-password" maxlength="8" required />
            </label>
            <button class="btn btn-primary auth-submit" type="submit">Login</button>
          </form>
        </div>

        <div
          class="auth-panel"
          role="tabpanel"
          id="panel-register"
          data-panel="register"
          aria-labelledby="tab-register"
          hidden
        >
          <h2 class="auth-panel-title">Create an account</h2>
          <p class="auth-panel-sub">Pick a unique username. Password can be up to 8 characters.</p>
          <form class="auth-form" data-form="register">
            <label class="auth-label">Name
              <input class="auth-input" name="name" autocomplete="name" maxlength="40" required />
            </label>
            <label class="auth-label">Username <span class="auth-hint">(must be unique)</span>
              <input class="auth-input" name="username" autocomplete="username" maxlength="24" required />
            </label>
            <label class="auth-label">Password <span class="auth-hint">(max 8 characters)</span>
              <input class="auth-input" name="password" type="password" autocomplete="new-password" maxlength="8" required />
            </label>
            <button class="btn btn-sky auth-submit" type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  `;

  const errorEl = root.querySelector("[data-error]");
  const loginForm = root.querySelector('[data-form="login"]');
  const registerForm = root.querySelector('[data-form="register"]');
  const loginPanel = root.querySelector('[data-panel="login"]');
  const registerPanel = root.querySelector('[data-panel="register"]');

  function showError(message) {
    errorEl.hidden = !message;
    errorEl.textContent = message || "";
  }

  function switchTab(which) {
    const isLogin = which === "login";
    root.querySelectorAll(".auth-tab").forEach((tab) => {
      const active = tab.dataset.tab === which;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    loginPanel.hidden = !isLogin;
    registerPanel.hidden = isLogin;
    loginPanel.classList.toggle("active", isLogin);
    registerPanel.classList.toggle("active", !isLogin);
    showError("");
  }

  root.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  async function handleAuth(kind, form) {
    showError("");
    const fd = new FormData(form);
    const username = String(fd.get("username") || "").trim();
    const password = String(fd.get("password") || "").trim();
    const name = String(fd.get("name") || "").trim();

    if (!username || !password) {
      showError("Enter a username and password.");
      return;
    }
    if (password.length > 8) {
      showError("Password can be at most 8 characters.");
      return;
    }
    if (kind === "register" && !name) {
      showError("Please enter your name.");
      return;
    }

    const submit = form.querySelector(".auth-submit");
    submit.disabled = true;
    try {
      const result =
        kind === "register"
          ? await api.register({ name, username, password })
          : await api.login({ username, password });
      setAuthSession({ token: result.token, user: result.user });
      onAuthenticated(result.user);
    } catch (err) {
      showError(escapeHtml(err.message || "Could not sign in."));
    } finally {
      submit.disabled = false;
    }
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAuth("login", loginForm);
  });
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAuth("register", registerForm);
  });

  return root;
}
