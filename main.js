// uninote.site: switches the Premium price on 2027-01-01 (JST) even if the page was built before that day.
(function () {
  'use strict';
  var now = Date.now();
  document.querySelectorAll('[data-price-change]').forEach(function (el) {
    if (now >= Date.parse(el.getAttribute('data-price-change'))) {
      var num = el.querySelector('.num');
      if (num) num.textContent = el.getAttribute('data-price-after');
    }
  });
  document.querySelectorAll('[data-hide-from]').forEach(function (el) {
    if (now >= Date.parse(el.getAttribute('data-hide-from'))) el.hidden = true;
  });
})();
