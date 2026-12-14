(function (APP) {
  'use strict';

  var registry = Object.create(null);

  function compareValues(a, b, type) {
    var aNil = a === null || a === undefined || a === '';
    var bNil = b === null || b === undefined || b === '';
    if (aNil && bNil) return 0;
    if (aNil) return 1;
    if (bNil) return -1;
    if (type === 'text') return String(a).localeCompare(String(b), 'ru');
    return Number(a) - Number(b);
  }

  function Table(cfg) {
    this.cfg = cfg;
    this.root = typeof cfg.root === 'string' ? document.getElementById(cfg.root) : cfg.root;
    this.rows = (cfg.data || []).slice();
    this.byId = Object.create(null);
    this.rows.forEach(function (row) {
      this.byId[row.id] = row;
    }, this);

    this.state = {
      sortKey: null,
      dir: 1,
      q: '',
      vendor: '',
      tags: [],
      tagMode: 'or',
      training: '',
      retention: '',
      policy: '',
      pinned: [],
      open: []
    };

    this.tbody = null;
    this.thead = null;
    this.build();
    this.restoreState();
    this.render();
  }

  Table.prototype.storageKey = function () {
    return 'table:' + this.cfg.id;
  };

  Table.prototype.restoreState = function () {
    if (!APP.storage) return;
    var saved = APP.storage.get(this.storageKey(), null);
    if (!saved) return;

    var st = this.state;
    ['vendor', 'tagMode', 'training', 'retention', 'policy'].forEach(function (key) {
      if (saved[key] !== undefined && saved[key] !== null) st[key] = saved[key];
    });
    if (Array.isArray(saved.tags)) st.tags = saved.tags.slice();
    if (Array.isArray(saved.pinned)) st.pinned = saved.pinned.slice();
    if (Array.isArray(saved.open)) st.open = saved.open.slice();

    if (saved.sortKey) {
      st.sortKey = saved.sortKey;
      st.dir = saved.dir || 1;
      var th = this.thead.querySelector('th[data-key="' + saved.sortKey + '"]');
      if (th) {
        th.classList.add('sorted');
        th.querySelector('.arrow').textContent = st.dir === 1 ? '▲' : '▼';
      }
    }
  };

  Table.prototype.saveState = function () {
    if (!APP.storage) return;
    APP.storage.set(this.storageKey(), {
      sortKey: this.state.sortKey,
      dir: this.state.dir,
      vendor: this.state.vendor,
      tags: this.state.tags,
      tagMode: this.state.tagMode,
      training: this.state.training,
      retention: this.state.retention,
      policy: this.state.policy,
      pinned: this.state.pinned,
      open: this.state.open
    });
  };

  Table.prototype.build = function () {
    var wrap = document.createElement('div');
    wrap.className = 'tablewrap';

    var table = document.createElement('table');
    table.className = 'grid' + (this.cfg.tableClass ? ' ' + this.cfg.tableClass : '');

    var thead = document.createElement('thead');
    var tr = document.createElement('tr');

    this.cfg.columns.forEach(function (col) {
      var th = document.createElement('th');
      th.dataset.key = col.key;
      if (col.type === 'num') th.className = 'num';
      if (col.name) th.className = 'col-name';
      if (col.title) th.title = col.title;

      var label = document.createElement('span');
      label.textContent = col.label;
      th.appendChild(label);

      if (col.bench && APP.bench && APP.bench[col.bench]) {
        var help = document.createElement('button');
        help.type = 'button';
        help.className = 'help-btn';
        help.textContent = '?';
        help.setAttribute('aria-label', 'О бенчмарке ' + col.label);
        th.appendChild(help);
        APP.tooltip.attach(help, APP.bench[col.bench].tip);
      }

      var arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = '▲▼';
      th.appendChild(arrow);

      th.addEventListener('click', function () {
        this.sortBy(col.key, th);
      }.bind(this));

      tr.appendChild(th);
    }, this);

    thead.appendChild(tr);
    table.appendChild(thead);

    this.tbody = document.createElement('tbody');
    table.appendChild(this.tbody);

    wrap.appendChild(table);
    this.table = table;
    this.thead = thead;
    this.root.appendChild(wrap);

    window.addEventListener('resize', function () {
      this.layoutPinned();
    }.bind(this));
  };

  Table.prototype.sortBy = function (key, th) {
    if (this.state.sortKey === key) {
      this.state.dir = -this.state.dir;
    } else {
      this.state.sortKey = key;
      var col = this.column(key);
      this.state.dir = col && col.type === 'text' ? 1 : -1;
    }
    Array.prototype.forEach.call(this.thead.querySelectorAll('th'), function (cell) {
      var sorted = cell === th;
      cell.classList.toggle('sorted', sorted);
      cell.querySelector('.arrow').textContent = sorted
        ? (this.state.dir === 1 ? '▲' : '▼')
        : '▲▼';
    }, this);
    this.render();
  };

  Table.prototype.column = function (key) {
    var found = null;
    this.cfg.columns.forEach(function (col) {
      if (col.key === key) found = col;
    });
    return found;
  };

  Table.prototype.comparator = function () {
    var key = this.state.sortKey;
    if (!key) return null;
    var col = this.column(key);
    var type = col && col.type;
    var dir = this.state.dir;
    var sort = col && col.sort;

    return function (a, b) {
      var va = sort ? sort(a) : a[key];
      var vb = sort ? sort(b) : b[key];
      var aNil = va === null || va === undefined || va === '';
      var bNil = vb === null || vb === undefined || vb === '';

      // Пустые значения всегда уходят вниз, независимо от направления сортировки.
      if (aNil && bNil) return 0;
      if (aNil) return 1;
      if (bNil) return -1;

      return compareValues(va, vb, type) * dir;
    };
  };

  Table.prototype.match = function (row) {
    var st = this.state;

    if (st.q) {
      var hay = (row.name + ' ' + (row.vendorName || '') + ' ' + (row.use || '') + ' ' + (row.id || '')).toLowerCase();
      if (hay.indexOf(st.q) === -1) return false;
    }

    if (st.vendor && row.vendor !== st.vendor) return false;

    if (st.training) {
      var training = row.policies ? !!row.policies.training : false;
      if (st.training === 'yes' && !training) return false;
      if (st.training === 'no' && training) return false;
    }

    if (st.retention && (!row.policies || row.policies.retention !== st.retention)) return false;
    if (st.policy && (!row.policies || row.policies.providerPolicy !== st.policy)) return false;

    if (st.tags.length) {
      var tags = APP.tagIds ? APP.tagIds(row) : [];
      var hit = st.tagMode === 'and'
        ? st.tags.every(function (tag) { return tags.indexOf(tag) !== -1; })
        : st.tags.some(function (tag) { return tags.indexOf(tag) !== -1; });
      if (!hit) return false;
    }

    return true;
  };

  Table.prototype.compute = function () {
    var st = this.state;
    var cmp = this.comparator();
    var filtered = this.rows.filter(this.match, this);
    var pinned = [];
    var rest = [];

    filtered.forEach(function (row) {
      if (st.pinned.indexOf(row.id) !== -1) pinned.push(row);
      else rest.push(row);
    });

    pinned.sort(function (a, b) {
      return st.pinned.indexOf(a.id) - st.pinned.indexOf(b.id);
    });

    if (cmp) rest.sort(cmp);

    var out = pinned.map(function (row) {
      return { type: 'row', row: row, pinned: true };
    });

    if (this.cfg.groups) {
      var groups = this.cfg.groups;
      groups.order.forEach(function (groupKey) {
        var part = rest.filter(function (row) {
          return groups.key(row) === groupKey;
        });
        if (!part.length) return;
        out.push({ type: 'group', label: groups.label(groupKey), count: part.length });
        part.forEach(function (row) {
          out.push({ type: 'row', row: row });
        });
      });
      var known = groups.order;
      var others = rest.filter(function (row) {
        return known.indexOf(groups.key(row)) === -1;
      });
      if (others.length) {
        out.push({ type: 'group', label: groups.otherLabel || 'Прочее', count: others.length });
        others.forEach(function (row) {
          out.push({ type: 'row', row: row });
        });
      }
    } else {
      rest.forEach(function (row) {
        out.push({ type: 'row', row: row });
      });
    }

    return out;
  };

  Table.prototype.render = function () {
    var items = this.compute();
    var columns = this.cfg.columns;
    var self = this;
    var html = [];

    items.forEach(function (item) {
      if (item.type === 'group') {
        html.push(
          '<tr class="group-row"><td colspan="' + columns.length + '">' +
          APP.dom.esc(item.label) + ' · ' + item.count +
          '</td></tr>'
        );
        return;
      }

      var row = item.row;
      var classes = [];
      if (row.ref) classes.push('is-ref');
      if (item.pinned) classes.push('is-pinned');
      if (self.cfg.rowClass) {
        var extra = self.cfg.rowClass(row);
        if (extra) classes.push(extra);
      }

      var cells = columns.map(function (col) {
        if (col.name) {
          return '<td class="col-name">' + self.nameCell(row, item.pinned) + '</td>';
        }
        var cell = col.cell ? col.cell(row) : { text: row[col.key] };
        if (typeof cell === 'string') cell = { text: cell };
        var cls = 'num' === col.type ? 'num ' : '';
        cls += cell.cls || '';
        return '<td class="' + cls.trim() + '">' + (cell.html || APP.dom.esc(cell.text)) + '</td>';
      });

      html.push(
        '<tr data-id="' + APP.dom.esc(row.id) + '"' +
        (classes.length ? ' class="' + classes.join(' ') + '"' : '') + '>' +
        cells.join('') + '</tr>'
      );

      if (self.cfg.detail && self.state.open.indexOf(row.id) !== -1) {
        var detail = self.cfg.detail(row);
        if (detail) {
          html.push(
            '<tr class="detail-row"><td colspan="' + columns.length + '">' + detail + '</td></tr>'
          );
        }
      }
    });

    this.tbody.innerHTML = html.join('');
    this.bindPins();
    this.layoutPinned();
    this.saveState();

    if (APP.onTableRendered) APP.onTableRendered(this.tbody);

    if (this.cfg.counterId) {
      var counter = document.getElementById(this.cfg.counterId);
      if (counter) {
        var visible = items.filter(function (item) { return item.type === 'row'; }).length;
        counter.textContent = visible + ' из ' + this.rows.length;
      }
    }
  };

  Table.prototype.bindPins = function () {
    var self = this;
    Array.prototype.forEach.call(this.tbody.querySelectorAll('.pin-btn'), function (btn) {
      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        self.togglePin(btn.dataset.id);
      });
    });
    Array.prototype.forEach.call(this.tbody.querySelectorAll('.exp-btn'), function (btn) {
      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        self.toggleOpen(btn.dataset.id);
      });
    });
  };

  // Закреплённые строки прилипают под шапкой и не уходят при прокрутке.
  Table.prototype.layoutPinned = function () {
    var rows = this.tbody.querySelectorAll('tr.is-pinned');
    if (!rows.length) return;

    var offset = this.thead ? this.thead.offsetHeight : 0;

    Array.prototype.forEach.call(rows, function (tr) {
      tr.style.top = offset + 'px';
      offset += tr.offsetHeight;
    });
  };

  Table.prototype.toggleOpen = function (id) {
    var index = this.state.open.indexOf(id);
    if (index === -1) this.state.open.push(id);
    else this.state.open.splice(index, 1);
    this.render();
  };

  Table.prototype.nameCell = function (row, pinned) {
    var tags = APP.tagsHtml ? APP.tagsHtml(row) : '';
    var name = APP.dom.esc(row.name);
    var ref = row.ref
      ? '<span class="ref-mark">ref' + (row.vendorName ? ' · ' + APP.dom.esc(row.vendorName) : '') + '</span>'
      : '';
    var caret = '';
    if (this.cfg.detail) {
      var isOpen = this.state.open.indexOf(row.id) !== -1;
      caret = '<button type="button" class="exp-btn" data-id="' + APP.dom.esc(row.id) + '" ' +
        'aria-expanded="' + (isOpen ? 'true' : 'false') + '" ' +
        'aria-label="Подробности">' + (isOpen ? '▾' : '▸') + '</button>';
    }
    return caret +
      '<button type="button" class="pin-btn" data-id="' + APP.dom.esc(row.id) + '" ' +
      'aria-pressed="' + (pinned ? 'true' : 'false') + '" ' +
      'aria-label="Закрепить строку">↑</button>' +
      '<span class="row-name">' + name + '</span>' + ref + tags;
  };

  Table.prototype.togglePin = function (id) {
    var index = this.state.pinned.indexOf(id);
    if (index === -1) this.state.pinned.push(id);
    else this.state.pinned.splice(index, 1);
    this.render();
  };

  Table.prototype.setFilter = function (key, value) {
    this.state[key] = value;
    this.render();
  };

  Table.prototype.toggleTag = function (id) {
    var index = this.state.tags.indexOf(id);
    if (index === -1) this.state.tags.push(id);
    else this.state.tags.splice(index, 1);
    this.render();
  };

  Table.prototype.setTagMode = function (mode) {
    this.state.tagMode = mode;
    this.render();
  };

  Table.prototype.setGroups = function (groups) {
    this.cfg.groups = groups || null;
    this.render();
  };

  // Пересобрать таблицу с другим набором колонок, сохранив состояние и фильтры.
  Table.prototype.setColumns = function (columns) {
    this.cfg.columns = columns;
    var wrap = this.root.querySelector('.tablewrap');
    if (wrap) this.root.removeChild(wrap);
    this.tbody = null;
    this.thead = null;
    this.state.sortKey = null;
    this.state.dir = 1;
    this.build();
    this.render();
  };

  Table.prototype.setData = function (rows) {    this.rows = rows.slice();
    this.byId = Object.create(null);
    this.rows.forEach(function (row) {
      this.byId[row.id] = row;
    }, this);
    this.render();
  };

  Table.prototype.reset = function () {
    this.state.q = '';
    this.state.vendor = '';
    this.state.tags = [];
    this.state.tagMode = 'or';
    this.state.training = '';
    this.state.retention = '';
    this.state.policy = '';
    this.state.pinned = [];
    this.state.open = [];
    this.state.sortKey = null;
    this.state.dir = 1;
    Array.prototype.forEach.call(this.thead.querySelectorAll('th'), function (cell) {
      cell.classList.remove('sorted');
      cell.querySelector('.arrow').textContent = '▲▼';
    });
    this.render();
  };

  APP.table = {
    create: function (cfg) {
      var instance = new Table(cfg);
      registry[cfg.id] = instance;
      return instance;
    },
    get: function (id) {
      return registry[id];
    }
  };
})(window.APP = window.APP || {});
