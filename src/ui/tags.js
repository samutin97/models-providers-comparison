(function (APP) {
  'use strict';

  function retentionHtml(value) {
    if (!value || !APP.retention[value]) return '';
    var item = APP.retention[value];
    return '<span class="tag-retention" data-retention="' + value + '">' + item.label + '</span>';
  }

  function tagsHtml(row) {
    var ids = APP.tagIds(row);
    if (!ids.length) return '';
    return ids.map(function (id) {
      var tag = APP.tags[id];
      if (!tag) return '';
      var cls = tag.tooltip ? 'tag has-tip' : 'tag';
      return '<span class="' + cls + '" data-tag="' + id + '" data-tone="' + tag.tone + '">' +
        APP.dom.esc(tag.label) + '</span>';
    }).join('');
  }

  function badge(id) {
    var tag = APP.tags[id];
    if (!tag) return '';
    return '<span class="tag" data-tone="' + tag.tone + '">' + APP.dom.esc(tag.label) + '</span>';
  }

  // После перерисовки таблицы подключаем тултипы к бейджам.
  APP.onTableRendered = function (root) {
    var nodes = root.querySelectorAll('.tag.has-tip');
    Array.prototype.forEach.call(nodes, function (node) {
      var tag = APP.tags[node.dataset.tag];
      if (tag && tag.tooltip) APP.tooltip.attach(node, tag.tooltip);
    });
  };

  APP.tagsHtml = tagsHtml;
  APP.retentionHtml = retentionHtml;
  APP.badge = badge;
})(window.APP = window.APP || {});
