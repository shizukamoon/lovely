// Komponen Auth: login / daftar pakai localStorage.
// Catatan: ini hanya di sisi browser, bukan keamanan sungguhan.
(function () {
  const USERS = 'lovely_users';
  const SESSION = 'lovely_session';

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

  async function hash(text) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // cadangan kalau dibuka lewat http biasa (misal tes di HP via IP lokal)
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619);
    return 'f' + (h >>> 0).toString(16);
  }

  document.body.insertAdjacentHTML('beforeend', `
  <div class="auth-overlay" id="authOverlay">
    <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="authTitle">
      <button type="button" class="auth-close" id="authClose" aria-label="Close">&times;</button>
      <div class="auth-image" aria-hidden="true"></div>
      <div class="auth-body">
        <h2 class="auth-title" id="authTitle"></h2>
        <p class="auth-sub" id="authSub"></p>
        <form class="auth-form" id="authForm" novalidate>
          <label>Username<input id="authUser" autocomplete="username" maxlength="24"></label>
          <label>Password<input id="authPass" type="password"></label>
          <label id="authConfirmWrap">Confirm password<input id="authConfirm" type="password" autocomplete="new-password"></label>
          <label class="auth-show"><input type="checkbox" id="authShow"> Show password</label>
          <div class="auth-error" id="authError" role="alert"></div>
          <button type="submit" class="auth-submit" id="authSubmit"></button>
        </form>
        <p class="auth-switch"><span id="authAsk"></span> <button type="button" id="authSwitch"></button></p>
      </div>
    </div>
  </div>`);

  const $ = id => document.getElementById(id);
  const overlay = $('authOverlay'), form = $('authForm');
  let mode = 'login';

  function setMode(next) {
    mode = next;
    const reg = mode === 'register';
    $('authTitle').textContent = reg ? 'Create Account' : 'Welcome Back';
    $('authSub').textContent = reg ? 'Sign up, it only takes a moment.' : 'Sign in to your lovely account.';
    $('authSubmit').textContent = reg ? 'Sign Up' : 'Sign In';
    $('authAsk').textContent = reg ? 'Already have an account?' : "Don't have an account?";
    $('authSwitch').textContent = reg ? 'Sign In' : 'Sign Up';
    $('authConfirmWrap').hidden = !reg;
    $('authPass').autocomplete = reg ? 'new-password' : 'current-password';
    $('authError').textContent = '';
    form.reset();
    $('authPass').type = $('authConfirm').type = 'password';
  }

  function open(next = 'login') {
    setMode(next);
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');
    $('authUser').focus();
  }
  function close() {
    overlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  function currentUser() { return read(SESSION, null); }

  function logout() {
    localStorage.removeItem(SESSION);
    render();
  }

  // Tombol di navbar + beri tahu halaman kalau status berubah
  function render() {
    const user = currentUser();
    const box = $('navAuth');
    if (box) {
      box.replaceChildren();
      if (user) {
        const name = document.createElement('span');
        name.className = 'nav-user';
        name.textContent = 'Hi, ' + user;
        box.append(name, button('Logout', 'nav-btn outline', logout));
      } else {
        box.append(button('Login', 'nav-btn', () => open('login')));
      }
    }
    document.dispatchEvent(new CustomEvent('authchange', { detail: user }));
  }
  function button(text, cls, onClick) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const username = $('authUser').value.trim();
    const key = username.toLowerCase();
    const password = $('authPass').value;
    const fail = msg => { $('authError').textContent = msg; };

    if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) return fail('Username must be 3-24 characters: letters, numbers, or _');
    if (password.length < 6) return fail('Password must be at least 6 characters.');

    try {
      const users = read(USERS, {});
      const exists = Object.prototype.hasOwnProperty.call(users, key);
      const hashed = await hash(key + ':' + password);

      if (mode === 'register') {
        if (exists) return fail('Username is already taken.');
        if (password !== $('authConfirm').value) return fail('Passwords do not match.');
        users[key] = { username, password: hashed };
        write(USERS, users);
      } else if (!exists || users[key].password !== hashed) {
        return fail('Incorrect username or password.');
      }
      write(SESSION, users[key].username);
      close();
      render();
    } catch {
      fail('The browser refused to save data (check private mode / storage permission).');
    }
  });

  $('authSwitch').addEventListener('click', () => setMode(mode === 'login' ? 'register' : 'login'));
  $('authShow').addEventListener('change', e => {
    $('authPass').type = $('authConfirm').type = e.target.checked ? 'text' : 'password';
  });
  $('authClose').addEventListener('click', close);
  overlay.addEventListener('mousedown', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  window.addEventListener('storage', render); // sinkron antar tab

  window.Auth = { open, close, logout, currentUser, render };
  render();
})();
