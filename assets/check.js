/* 입력 실수 점검 (주소 끝에 &check=1 을 붙였을 때만 불러옴). 화면 오른쪽 위에 결과를 표시합니다. */
(function () {
  'use strict';
  var MARK = '【수정】';
  function walk(o, path, fn) {
    if (typeof o === 'string') return fn(path, o);
    if (Array.isArray(o)) return o.forEach(function (v, i) { walk(v, path + '[' + (i + 1) + ']', fn); });
    if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { walk(o[k], path ? path + '.' + k : k, fn); });
  }
  function imageExists(url) {
    return new Promise(function (ok) {
      var i = new Image(); i.onload = function () { ok(true); }; i.onerror = function () { ok(false); }; i.src = url + '?c=' + Date.now();
    });
  }
  window.PromoCheck = {
    run: function (month, base, caught) {
      var bad = [], warn = [], good = [];
      var p = window.PROMO;
      if (caught.length) caught.forEach(function (m) { bad.push('파일 안의 글자 오류: ' + m + ' → 따옴표·쉼표·괄호가 빠지지 않았는지 보세요'); });
      if (window.PROMO_LOAD_ERROR) bad.push('불러오기 실패: ' + window.PROMO_LOAD_ERROR);
      var done = Promise.resolve();
      if (p) {
        if (p.month !== month) bad.push('data.js 의 month("' + p.month + '") 가 폴더 이름("' + month + '")과 다릅니다');
        else good.push('month 값이 폴더 이름과 같음');
        var left = []; walk(p, '', function (path, v) { if (v.indexOf(MARK) !== -1) left.push(path); });
        if (left.length) bad.push('아직 고치지 않은 칸 ' + left.length + '곳 (' + MARK + ' 표시): ' + left.slice(0, 5).join(', ') + (left.length > 5 ? ' 외' : ''));
        else good.push(MARK + ' 표시가 남아 있지 않음');
        var imgs = []; (function find(o, path) {
          if (o && typeof o === 'object') {
            if (typeof o.pc === 'string') { imgs.push([path, o.pc]); if (o.mobile) imgs.push([path + '(모바일)', o.mobile]); }
            else Object.keys(o).forEach(function (k) { find(o[k], path ? path + '.' + k : k); });
          }
        })(p, '');
        done = Promise.all(imgs.map(function (x) { return imageExists(base + 'images/' + x[1]).then(function (ok) { return ok ? null : x; }); })).then(function (r) {
          var miss = r.filter(Boolean);
          if (miss.length) miss.forEach(function (x) { bad.push('이미지 파일 없음: images/' + x[1] + ' (' + x[0] + ')'); });
          else good.push('이미지 ' + imgs.length + '개 모두 있음');
        });
        (p.quicklinks || []).forEach(function (q) {
          if (!document.querySelector(q.href)) bad.push('바로가기 "' + q.label + '" 이 가리키는 영역(' + q.href + ')이 없습니다');
        });
        var n = p.newcar, d = p.deposit;
        n.rows.forEach(function (r, i) {
          if (r.length !== 6) bad.push('신차 할인표 ' + (i + 1) + '번째 줄: 칸이 ' + r.length + '개 (6개여야 함)');
          else if (n.makers.indexOf(r[0]) === -1) warn.push('신차 할인표 ' + (i + 1) + '번째 줄 제조사 "' + r[0] + '" 가 makers 목록에 없어 필터에 안 잡힙니다');
          if (typeof r[2] !== 'number') bad.push('신차 할인표 ' + (i + 1) + '번째 줄 대수가 숫자가 아닙니다');
        });
        d.rows.forEach(function (r, i) {
          if (r.length !== 5) bad.push('보증금표 ' + (i + 1) + '번째 줄: 칸이 ' + r.length + '개 (5개여야 함)');
          else if (typeof r[2] !== 'number' || typeof r[3] !== 'number') bad.push('보증금표 ' + (i + 1) + '번째 줄(' + r[1] + ') 금액이 숫자가 아닙니다');
        });
        var cars = [];
        ((p.featured && p.featured.cards) || []).forEach(function (c, i) {
          var t = String(c.car || '').trim();
          if (!t) warn.push('메인 카드 ' + (i + 1) + '번에 car(상담용 차종명)가 없어 카드 제목이 그대로 쓰입니다');
          cars.push(t || String(c.title || c.titleHtml || '').replace(/<[^>]*>/g, '').trim());
        });
        ((p.consult && p.consult.cars) || []).forEach(function (t) { cars.push(String(t)); });
        var oddCars = cars.filter(function (t) { return /[^\p{L}\p{N}\s·\-./]/u.test(t); });
        if (oddCars.length) bad.push('상담 차종명에 쓸 수 없는 글자가 있습니다(다이렉트에서 삭제됨): ' + oddCars.join(', '));
        else if (!cars.length) bad.push('상담신청 차종이 하나도 없습니다');
        else good.push('상담신청 차종 ' + cars.length + '개(+기타): ' + cars.join(', '));
        good.push('신차 할인표 ' + n.rows.length + '줄, 보증금표 ' + d.rows.length + '줄 확인');
      }
      done.then(function () {
        var box = document.createElement('div');
        box.style.cssText = 'position:fixed;z-index:99999;top:10px;right:10px;width:min(420px,92vw);max-height:80vh;overflow:auto;background:#fff;border:3px solid ' + (bad.length ? '#c0192a' : '#1b7f4b') + ';border-radius:12px;padding:14px 16px;font:13px/1.6 sans-serif;color:#222;box-shadow:0 8px 30px #0004';
        var li = function (c, t) { return '<li style="color:' + c + '">' + t.replace(/[<>&]/g, '') + '</li>'; };
        box.innerHTML = '<b style="font-size:15px">' + (bad.length ? '✗ 고칠 곳 ' + bad.length + '건' : '✓ 문제 없음') + ' · ' + month + '</b>' +
          '<ul style="margin:8px 0 0;padding-left:18px">' + bad.map(function (t) { return li('#c0192a', t); }).join('') + warn.map(function (t) { return li('#a86a00', '주의: ' + t); }).join('') + good.map(function (t) { return li('#1b7f4b', t); }).join('') + '</ul>' +
          '<button style="margin-top:8px" onclick="this.parentNode.remove()">닫기</button>';
        document.body.appendChild(box);
        window.PROMO_CHECK_RESULT = { bad: bad, warn: warn, good: good };
      });
    }
  };
})();
