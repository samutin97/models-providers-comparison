(function (APP) {
  'use strict';

  // Собирает референсные модели из файлов вендоров и склеивает их с моделями подписки.
  var packs = APP.vendorData || {};
  var reference = [];

  Object.keys(packs).forEach(function (key) {
    var pack = packs[key];
    (pack.models || []).forEach(function (model) {
      if (!model.ref) return;
      model.vendor = pack.vendor;
      model.vendorName = APP.vendorName(pack.vendor);
      model.isFree = false;
      model.limits = null;
      model.policies = null;
      reference.push(model);
    });
  });

  APP.referenceModels = reference;
  APP.allModels = APP.models.concat(reference);
})(window.APP = window.APP || {});
