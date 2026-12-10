(function (APP) {
  'use strict';

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ESC[ch];
    });
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === 'text') node.textContent = attrs[key];
        else if (key === 'html') node.innerHTML = attrs[key];
        else if (key === 'class') node.className = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    if (children) {
      children.forEach(function (child) {
        if (child) node.appendChild(child);
      });
    }
    return node;
  }

  function isNil(value) {
    return value === null || value === undefined || value === '';
  }

  function num(value, digits) {
    if (isNil(value)) return '—';
    var d = digits === undefined ? 1 : digits;
    return Number(value).toFixed(d);
  }

  function int(value) {
    if (isNil(value)) return '—';
    var n = Number(value);
    if (n >= 100) return Math.round(n).toLocaleString('ru-RU');
    return (Math.round(n * 10) / 10).toLocaleString('ru-RU');
  }

  function money(value) {
    if (isNil(value)) return '—';
    var n = Number(value);
    return '$' + (Number.isInteger(n) ? n : n);
  }

  function ratio(value) {
    if (isNil(value)) return '—';
    var n = Number(value);
    var rounded = Math.abs(n - Math.round(n)) < 0.02 ? Math.round(n) : Math.round(n * 100) / 100;
    return '×' + rounded + ' (+' + Math.round((rounded - 1) * 100) + '%)';
  }

  function pct(value) {
    if (isNil(value)) return '—';
    return Math.round(Number(value) * 100) + '%';
  }

  function index(list, key) {
    var map = Object.create(null);
    list.forEach(function (item) {
      map[item[key]] = item;
    });
    return map;
  }

  APP.modules = APP.modules || [];

  APP.dom = {
    esc: esc,
    el: el,
    isNil: isNil,
    num: num,
    int: int,
    money: money,
    ratio: ratio,
    pct: pct,
    index: index
  };
})(window.APP = window.APP || {});
