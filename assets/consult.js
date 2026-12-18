/* 오른쪽 아래 상담신청 버튼 + 입력 창. 접수는 다이렉트의 프로모션 접수 API(POST /promo/inquiry)로 바로 보내며, 저장은 다이렉트에서 합니다. */
(function () {
  'use strict';
  var endpoint = window.CONSULT_ENDPOINT;
  var btn = document.getElementById('consult-open');
  if (!btn || !endpoint) return; // 주소가 없으면 버튼을 숨겨 둔 채로 둠
  btn.hidden = false;

  var consent = window.CONSULT_CONSENT || { title: '', lines: [] };
  var dlg, lastFocus, sending = false;
  var esc = function (v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  function carOptions() {
    var p = window.PROMO || {}, list = [];
    ((p.featured && p.featured.cards) || []).forEach(function (c) {
      var t = String(c.car || c.title || c.titleHtml || '').replace(/<[^>]*>/g, '').trim();
      if (t) list.push(t);
    });
    ((p.consult && p.consult.cars) || []).forEach(function (t) { if (list.indexOf(t) === -1) list.push(t); });
    list.push('기타 · 차량 추천 상담');
    return list;
  }

  function inflow() {
    var q = new URLSearchParams(location.search), keep = [];
    q.forEach(function (v, k) { if (/^(utm_|n_|gclid|fbclid)/.test(k)) keep.push(k + '=' + v); });
    var ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    keep.push('page=promo-landing', 'month=' + ((window.PROMO && window.PROMO.month) || ''));
    if (ref) keep.push('ref=' + ref);
    return keep.join('&').slice(0, 300);
  }

  function build() {
    dlg = document.createElement('div');
    dlg.className = 'consult-overlay'; dlg.hidden = true;
    dlg.innerHTML =
      '<div class="consult-box" role="dialog" aria-modal="true" aria-labelledby="consult-title" tabindex="-1">' +
      '<button type="button" class="consult-close" aria-label="닫기">×</button>' +
      '<div data-step="form"><h2 id="consult-title">상담 신청</h2><p class="consult-sub">연락처를 남겨 주시면 확인 후 연락드립니다.</p>' +
      '<form novalidate><label>이름 (선택)<input name="name" autocomplete="name" maxlength="20" placeholder="홍길동"></label>' +
      '<label>휴대폰 번호<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-1234-5678" required></label>' +
      '<label>관심 차종<select name="car">' + carOptions().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '<div class="consult-hp" aria-hidden="true"><label>웹사이트<input name="hp" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="consult-agree"><b>' + esc(consent.title) + '</b><ul>' + consent.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
      (window.PRIVACY_POLICY ? '<button type="button" class="consult-policy" data-act="policy">' + esc(consent.policyLabel || '개인정보 처리방침') + '</button>' : '') +
      '<label class="consult-check"><input type="checkbox" name="consent"> 위 내용에 동의합니다.</label></div>' +
      '<p class="consult-error" role="alert" hidden></p><button type="submit" class="consult-submit">상담 신청하기</button></form></div>' +
      '<div data-step="confirm" hidden><h2>휴대폰 번호 확인</h2><p class="consult-sub">입력하신 번호로 상담 연락을 드릴 예정입니다.</p><p class="consult-number"></p>' +
      '<button type="button" class="consult-submit" data-act="send">맞습니다, 상담 신청하기</button><button type="button" class="consult-ghost" data-act="edit">번호 수정하기</button></div>' +
      '<div data-step="done" hidden><h2>접수되었습니다</h2><p class="consult-sub">상담 신청이 접수되었습니다. 확인 후 입력하신 번호로 연락드리겠습니다.</p><button type="button" class="consult-submit" data-act="close">닫기</button></div>' +
      '</div>';
    document.body.appendChild(dlg);

    var form = dlg.querySelector('form'), err = dlg.querySelector('.consult-error');
    var phone = form.elements.phone;
    phone.addEventListener('input', function () {
      var d = phone.value.replace(/\D/g, '').slice(0, 11);
      phone.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + '-' + d.slice(3) : d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim(), digits = phone.value.replace(/\D/g, '');
      var msg = (name && !/^[가-힣\s·]{2,20}$/.test(name)) ? '이름은 한글 2자 이상으로 입력해 주세요. (입력하지 않아도 됩니다)' : !/^010\d{7,8}$/.test(digits) ? '010으로 시작하는 휴대폰 번호를 정확히 입력해 주세요.' : !form.elements.consent.checked ? '개인정보 수집·이용에 동의해 주세요.' : '';
      err.hidden = !msg; err.textContent = msg;
      if (msg) return;
      dlg.querySelector('.consult-number').textContent = phone.value;
      step('confirm');
    });
    dlg.addEventListener('click', function (e) {
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (e.target === dlg || e.target.classList.contains('consult-close') || act === 'close') close();
      else if (act === 'edit') step('form');
      else if (act === 'policy') openPolicy();
      else if (act === 'send') send(form, e.target);
    });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* 개인정보 처리방침 팝업 (상담신청 창 위에 겹쳐서 열림) */
  var pol, polFocus;
  function openPolicy() {
    var P = window.PRIVACY_POLICY;
    if (!pol) {
      var html = '';
      P.sections.forEach(function (sec) {
        if (sec.h) html += '<h3>' + esc(sec.h) + '</h3>';
        var list = false;
        sec.body.forEach(function (t) {
          var li = t.indexOf('- ') === 0;
          if (list && !li) { html += '</ul>'; list = false; }
          if (li) { if (!list) { html += '<ul>'; list = true; } html += '<li>' + esc(t.slice(2)) + '</li>'; }
          else if (t.indexOf('## ') === 0) html += '<h4>' + esc(t.slice(3)) + '</h4>';
          else html += '<p>' + esc(t) + '</p>';
        });
        if (list) html += '</ul>';
      });
      pol = document.createElement('div');
      pol.className = 'consult-overlay consult-policy-overlay'; pol.hidden = true;
      pol.innerHTML = '<div class="consult-box consult-policy-box" role="dialog" aria-modal="true" aria-labelledby="policy-title" tabindex="-1">' +
        '<button type="button" class="consult-close" aria-label="닫기" data-pclose="1">×</button><h2 id="policy-title">' + esc(P.title) + '</h2>' +
        '<div class="consult-policy-text">' + html + '</div><button type="button" class="consult-submit" data-pclose="1">닫기</button></div>';
      document.body.appendChild(pol);
      pol.addEventListener('click', function (e) { if (e.target === pol || e.target.getAttribute('data-pclose')) closePolicy(); });
      pol.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closePolicy(); } });
    }
    polFocus = document.activeElement; pol.hidden = false;
    pol.querySelector('.consult-policy-text').scrollTop = 0;
    pol.querySelector('.consult-box').focus();
  }
  function closePolicy() { pol.hidden = true; if (polFocus) polFocus.focus(); }

  function step(name) {
    dlg.querySelectorAll('[data-step]').forEach(function (s) { s.hidden = s.getAttribute('data-step') !== name; });
    var first = dlg.querySelector('[data-step="' + name + '"]:not([hidden]) input, [data-step="' + name + '"]:not([hidden]) button[data-act]');
    if (first) first.focus();
  }

  function send(form, button) {
    if (sending) return;
    sending = true; button.disabled = true; button.textContent = '접수 중…';
    // 다이렉트 접수 API 칸 이름에 맞춤 (차종은 다이렉트가 허용하는 글자만 남김)
    var body = {
      user_name: form.elements.name.value.trim(), phone: form.elements.phone.value,
      etc_1: form.elements.car.value.replace(/[^\p{L}\p{N}\s·\-./]/gu, '').trim().slice(0, 100),
      hp: form.elements.hp.value, consent: form.elements.consent.checked, inflow_params: inflow()
    };
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (r) {
        if (r.j && r.j.success) { form.reset(); step('done'); return; }
        console.warn('[상담신청] 접수 실패 status=' + r.s, r.j && (r.j.errors || r.j.message)); // 사유 확인용(입력한 값은 기록하지 않음)
        throw new Error(r.s === 429 ? 'rate' : 'fail');
      })
      .catch(function (e) {
        step('form');
        var err = dlg.querySelector('.consult-error'); err.hidden = false;
        err.textContent = e.message === 'rate' ? '짧은 시간에 여러 번 신청되었습니다. 잠시 후 다시 시도해 주세요.' : '접수에 실패했습니다. 잠시 후 다시 시도하시거나 전화 상담 1661-9763으로 문의해 주세요.';
      })
      .then(function () { sending = false; button.disabled = false; button.textContent = '맞습니다, 상담 신청하기'; });
  }

  function open() { if (!dlg) build(); lastFocus = document.activeElement; dlg.hidden = false; document.body.classList.add('consult-lock'); step('form'); }
  function close() { dlg.hidden = true; document.body.classList.remove('consult-lock'); if (lastFocus) lastFocus.focus(); }
  btn.addEventListener('click', open);
})();
