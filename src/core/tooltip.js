(function (APP) {
  'use strict';

  var node = null;
  var openFor = null;
  var timer = null;
  var seq = 0;
  var DELAY = 120;
  var GAP = 8;
  var MARGIN = 12;

  function ensure() {
    if (node) return node;
    node = document.createElement('div');
    node.className = 'tt';
    node.setAttribute('role', 'tooltip');
    document.body.appendChild(node);
    return node;
  }

  function build(content) {
    var box = document.createDocumentFragment();

    if (content.title) {
      var title = document.createElement('div');
      title.className = 'tt-title';
      title.textContent = content.title;
      box.appendChild(title);
    }

    var body = content.body;
    if (body) {
      var lines = Array.isArray(body) ? body : [body];
      lines.forEach(function (line) {
        var p = document.createElement('p');
        p.className = 'tt-body';
        p.textContent = line;
        box.appendChild(p);
      });
    }

    if (content.list && content.list.length) {
      var ul = document.createElement('ul');
      content.list.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }

    if (content.link) {
      var link = document.createElement('a');
      link.className = 'tt-link';
      link.href = content.link.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = content.link.label || content.link.href;
      box.appendChild(link);
    }

    return box;
  }

  function place(anchor) {
    var rect = anchor.getBoundingClientRect();
    var width = node.offsetWidth;
    var height = node.offsetHeight;

    var left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN));

    var top = rect.bottom + GAP;
    if (top + height > window.innerHeight - MARGIN) {
      top = rect.top - height - GAP;
    }
    if (top < MARGIN) top = MARGIN;

    node.style.left = Math.round(left) + 'px';
    node.style.top = Math.round(top) + 'px';
  }

  function show(anchor, content) {
    var box = ensure();
    box.textContent = '';
    box.appendChild(build(content));
    box.style.visibility = 'hidden';
    box.classList.add('is-open');
    place(anchor);
    box.style.visibility = '';
    openFor = anchor;
  }

  function hide() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (!node) return;
    node.classList.remove('is-open');
    openFor = null;
  }

  function attach(anchor, content) {
    if (!anchor || !content) return;

    seq += 1;
    var id = 'tt-' + seq;
    node = ensure();
    anchor.setAttribute('aria-describedby', id);

    anchor.addEventListener('mouseenter', function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        show(anchor, content);
      }, DELAY);
    });

    anchor.addEventListener('mouseleave', hide);
    anchor.addEventListener('blur', hide);
    anchor.addEventListener('focus', function () {
      show(anchor, content);
    });

    anchor.addEventListener('click', function (event) {
      event.stopPropagation();
      if (openFor === anchor) hide();
      else show(anchor, content);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') hide();
  });

  document.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);

  APP.tooltip = {
    attach: attach,
    hide: hide
  };
})(window.APP = window.APP || {});
