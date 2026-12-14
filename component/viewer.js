// Komponen Image Viewer: modal zoom.
//   ImageViewer.open('img/foto.jpg', { title: 'Judul', href: 'player.html?id=x' })
// Zoom: tombol + / - / 1:1, scroll mouse, klik gambar (toggle), geser saat ter-zoom.
// Tutup: tombol ×, Esc, atau klik area gelap.
(function () {
  let root, stage, img, titleEl, watchEl, zoomEl;
  let scale = 1, tx = 0, ty = 0, drag = null, moved = false, downOnImg = false;
  const MAX = 6, TOGGLE = 2.5;

  function build() {
    root = document.createElement('div');
    root.className = 'iv';
    root.hidden = true;
    root.innerHTML =
      '<div class="iv-bar">' +
        '<div class="iv-title"></div>' +
        '<a class="iv-btn watch" hidden>Watch</a>' +
        '<button type="button" class="iv-btn" data-act="out" aria-label="Zoom out">−</button>' +
        '<button type="button" class="iv-btn" data-act="reset" aria-label="Reset zoom">100%</button>' +
        '<button type="button" class="iv-btn" data-act="in" aria-label="Zoom in">+</button>' +
        '<button type="button" class="iv-btn" data-act="close" aria-label="Close">×</button>' +
      '</div>' +
      '<div class="iv-stage"><img class="iv-img" alt="" draggable="false"></div>';
    document.body.append(root);
    stage = root.querySelector('.iv-stage');
    img = root.querySelector('.iv-img');
    titleEl = root.querySelector('.iv-title');
    watchEl = root.querySelector('.watch');
    zoomEl = root.querySelector('[data-act="reset"]');

    root.querySelector('.iv-bar').addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'close') close();
      else if (act === 'in') setScale(scale * 1.4);
      else if (act === 'out') setScale(scale / 1.4);
      else setScale(1);
    });
    watchEl.addEventListener('click', close);

    stage.addEventListener('wheel', e => {
      e.preventDefault();
      setScale(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
    }, { passive: false });

    stage.addEventListener('pointerdown', e => {
      drag = { x: e.clientX, y: e.clientY, tx, ty };
      moved = false;
      downOnImg = e.target === img;   // dicatat sebelum pointer capture mengubah target event
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (scale > 1 && moved) {
        tx = drag.tx + dx; ty = drag.ty + dy;
        stage.classList.add('dragging');
        apply();
      }
    });
    stage.addEventListener('pointerup', e => {
      const wasDrag = moved;
      drag = null;
      stage.classList.remove('dragging');
      if (wasDrag) return;
      if (downOnImg) setScale(scale > 1 ? 1 : TOGGLE);   // klik gambar: zoom / normal
      else close();                                              // klik area gelap: tutup
    });
    stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('dragging'); });

    document.addEventListener('keydown', e => {
      if (root.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === '+' || e.key === '=') setScale(scale * 1.4);
      else if (e.key === '-') setScale(scale / 1.4);
      else if (e.key === '0') setScale(1);
    });
  }

  function apply() {
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    stage.classList.toggle('zoomed', scale > 1);
    zoomEl.textContent = Math.round(scale * 100) + '%';
  }
  function setScale(s) {
    scale = Math.min(MAX, Math.max(1, s));
    if (scale === 1) { tx = 0; ty = 0; }
    apply();
  }

  function open(src, opts) {
    if (!src) return;
    if (!root) build();
    opts = opts || {};
    img.src = src;
    img.alt = opts.title || '';
    titleEl.textContent = opts.title || '';
    if (opts.href) { watchEl.href = opts.href; watchEl.textContent = opts.label || 'Watch'; watchEl.hidden = false; } else { watchEl.hidden = true; }
    scale = 1; tx = 0; ty = 0; apply();
    root.hidden = false;
    document.body.classList.add('no-scroll');
  }
  function close() {
    if (!root) return;
    root.hidden = true;
    img.removeAttribute('src');
    document.body.classList.remove('no-scroll');
  }

  window.ImageViewer = { open, close };
})();
