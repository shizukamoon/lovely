// Komponen Footer. Pakai: <div id="footer"></div>
(function () {
  const root = document.getElementById('footer');
  if (!root) return;
  root.outerHTML = `
  <footer class="footer">
    <div class="footer-logo">lovely<span>.com</span></div>
    <p>&copy; ${new Date().getFullYear()} lovely. All rights reserved.</p>
  </footer>`;
})();
