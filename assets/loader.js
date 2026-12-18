/*
 * 월 선택 → 내용 불러오기.
 * - 주소 끝에 ?m=2027-01 : 다음 달 미리보기
 * - 주소 끝에 ?m=2027-01&check=1 : 입력 실수 점검
 * - active.js, data.js, theme 파일에는 5분 단위 꼬리표(?v=)를 붙여, 월이 바뀐 뒤 옛 화면이 오래 남지 않게 함
 */
(function () {
  'use strict';
  var params = new URLSearchParams(location.search);
  var checking = params.has('check');
  var stamp = '?v=' + Math.floor(Date.now() / 300000);
  var caught = [];
  if (checking) window.addEventListener('error', function (e) { if (e.message) caught.push(e.message + (e.filename ? ' (' + e.filename.split('/').slice(-2).join('/') + ' ' + e.lineno + '번째 줄)' : '')); });
  function load(tag, attrs) {
    return new Promise(function (ok, fail) {
      var el = document.createElement(tag);
      Object.keys(attrs).forEach(function (k) { el[k] = attrs[k]; });
      el.onload = ok; el.onerror = function () { fail(new Error(attrs.src || attrs.href)); };
      document.head.appendChild(el);
    });
  }
  function seq(list, fn) { return list.reduce(function (p, x) { return p.then(function () { return fn(x); }); }, Promise.resolve()); }
  var month, base;
  load('script', { src: 'months/active.js' + stamp }).then(function () {
    var asked = params.get('m');
    month = /^\d{4}-\d{2}$/.test(asked || '') ? asked : window.PROMO_ACTIVE;
    base = 'months/' + month + '/';
    return load('script', { src: base + 'data.js' + stamp });
  }).then(function () {
    if (!window.PROMO) throw new Error('data.js 안에 window.PROMO 가 없습니다');
    var t = window.PROMO.themeFiles || {};
    return seq(t.css || [], function (f) { return load('link', { rel: 'stylesheet', href: base + f + stamp }); })
      .then(function () { return seq(t.js || [], function (f) { return load('script', { src: base + f + stamp }); }); });
  }).then(function () {
    window.renderPromo(window.PROMO, base);
  }).catch(function (e) {
    var msg = String(e.message || e).replace(/[<>&]/g, '');
    document.getElementById('promo-main').innerHTML = '<p style="padding:60px 20px;text-align:center">프로모션 내용을 불러오지 못했습니다.<br/>(' + msg + ')' +
      (checking ? '' : '<br/>주소 끝에 ?m=연-월&amp;check=1 을 붙이면 원인을 볼 수 있습니다.') + '</p>';
    window.PROMO_LOAD_ERROR = msg;
  }).then(function () {
    if (!checking) return;
    return load('script', { src: 'assets/check.js' + stamp }).then(function () { window.PromoCheck.run(month, base, caught); });
  });
})();
