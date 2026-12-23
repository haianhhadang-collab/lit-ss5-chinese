// Bản Trung – Việt · zh-giao-dien.js
// Chỉnh giao diện riêng cho bản Trung, nạp sau dream-ui/js/icons.js và ui-zh.js, trước ui.js.
// - Biểu tượng "mảnh chữ" (Mảnh chữ, bộ đếm mảnh, hướng dẫn): tấm giấy vẽ chữ "A" của bản tiếng Anh → tấm giấy có chữ 字.
// Cú pháp chạy được trên Chrome 83.
"use strict";
(function () {
  var kit = window.DreamUI;
  if (!kit) return;
  function manh(size) {
    size = Math.max(16, Math.min(512, Number(size) || 48));
    return '<svg xmlns="http://www.w3.org/2000/svg" class="svg-bt dream-icon" width="' + size + '" height="' + size +
      '" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#665035" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      '<path fill="#fff1cc" d="M15 8l37 5-5 44-38-5z"/></g>' +
      '<text x="32" y="43" text-anchor="middle" font-size="28" font-weight="700" fill="#665035" font-family="HanSans, \'Microsoft YaHei\', sans-serif"' +
      ' transform="rotate(7 32 33)">字</text></svg>';
  }
  var svgCu = kit.svg, iconCu = kit.icon;
  kit.svg = function (name, size) { return name === "manh" ? manh(size) : svgCu.apply(kit, arguments); };
  kit.icon = function (name, size) { return name === "manh" ? manh(size) : iconCu.apply(kit, arguments); };
})();
