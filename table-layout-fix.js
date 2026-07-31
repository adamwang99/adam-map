/* Adam Map table layout: stable business-column order and an obvious two-axis scroll area. */
(function () {
  'use strict';
  var busy = false;
  var rank = function (label, index) {
    var s = (label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (s === '#' || s.indexOf('stt') >= 0) return 0;
    if (s.indexOf('ten dia diem') >= 0 || s === 'ten' || s.indexOf('name') >= 0) return 1;
    if (s.indexOf('dia chi') >= 0 || s.indexOf('address') >= 0) return 2;
    if (s.indexOf('dien thoai') >= 0 || s.indexOf('phone') >= 0 || s.indexOf('tel') >= 0) return 3;
    if (s.indexOf('email') >= 0) return 4;
    if (s.indexOf('website') >= 0 || s.indexOf('web') >= 0 || s.indexOf('domain') >= 0) return 5;
    if (s.indexOf('google maps') >= 0 || s === 'google maps') return 6;
    if (s.indexOf('gio') >= 0 || s.indexOf('trang thai') >= 0 || s.indexOf('status') >= 0) return 7;
    if (s.indexOf('danh muc') >= 0 || s.indexOf('category') >= 0) return 8;
    if (s.indexOf('text tho') >= 0 || s.indexOf('raw') >= 0) return 9;
    if (s.indexOf('toa do') >= 0 || s.indexOf('coordinate') >= 0 || s.indexOf('lat') >= 0) return 10;
    if (s.indexOf('danh gia') >= 0 || s.indexOf('rating') >= 0 || s.indexOf('review') >= 0) return 11;
    if (s.indexOf('image') >= 0 || s.indexOf('anh') >= 0) return 12;
    return 20 + index;
  };
  function fix() {
    if (busy) return;
    busy = true;
    try {
      document.querySelectorAll('#root table').forEach(function (table) {
        var head = table.querySelector('thead tr');
        if (!head) return;
        var headers = Array.prototype.slice.call(head.children);
        if (headers.length < 2) return;
        var order = headers.map(function (cell, i) { return { i: i, r: rank(cell.textContent, i) }; })
          .sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.i; });
        if (!order.every(function (value, i) { return value === i; })) {
          Array.prototype.slice.call(table.querySelectorAll('tr')).forEach(function (row) {
            var cells = Array.prototype.slice.call(row.children);
            if (cells.length !== headers.length) return;
            order.forEach(function (i) { row.appendChild(cells[i]); });
          });
        }
        table.style.minWidth = Math.max(1600, headers.length * 150) + 'px';
        table.style.width = 'max-content';
        /* The bundled table uses two nested scrollers: outer = horizontal,
           inner = vertical. Keep them in that order so both axes are usable. */
        var vertical = table.parentElement;
        var horizontal = vertical && vertical.parentElement;
        if (horizontal) {
          horizontal.style.overflowX = 'scroll';
          horizontal.style.overflowY = 'visible';
          horizontal.style.maxWidth = '100%';
          horizontal.style.scrollbarGutter = 'stable';
          /* A newly opened table always starts at the business columns. Do
             this once only; users can still scroll horizontally afterwards. */
          if (!horizontal.dataset.adamScrollReady) {
            horizontal.scrollLeft = 0;
            horizontal.dataset.adamScrollReady = '1';
          }
        }
        if (vertical) {
          vertical.style.overflowY = 'auto';
          vertical.style.overflowX = 'visible';
          vertical.style.maxHeight = vertical.style.maxHeight || 'calc(100vh - 170px)';
        }
      });
    } finally { busy = false; }
  }
  var observer = new MutationObserver(function () { window.requestAnimationFrame(fix); });
  observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  window.addEventListener('load', fix);
  setTimeout(fix, 300);
  setTimeout(fix, 1000);
  setInterval(fix, 750);
})();
