/*
 * 월별 프로모션 화면 그리기 (매월 수정하지 않는 공통 코드)
 * 내용은 months/<연-월>/data.js 의 window.PROMO 에서 읽습니다.
 */
(function () {
  'use strict';

  var esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fill = function (text, n) { return String(text).replace(/\{n\}/g, n); };

  function picture(base, img, opts) {
    opts = opts || {};
    var attrs = ' alt="' + esc(img.alt) + '"' + (opts.cls ? ' class="' + opts.cls + '"' : '') +
      ' decoding="async" loading="' + (opts.eager ? 'eager' : 'lazy') + '"' +
      (img.width ? ' width="' + img.width + '" height="' + img.height + '"' : '');
    return '<picture' + (opts.pictureCls ? ' class="' + opts.pictureCls + '"' : '') + '>' +
      (img.mobile ? '<source media="(max-width:' + (opts.maxw || 700) + 'px)" srcset="' + base + 'images/' + esc(img.mobile) + '"/>' : '') +
      '<img' + attrs + ' src="' + base + 'images/' + esc(img.pc) + '"/></picture>';
  }

  function header(p) {
    return '<header class="header"><div class="brand">하모니렌트카</div><div class="header-right"><span class="date-label">' +
      esc(p.header.dateLabel) + '</span><span class="season-dot">' + esc(p.header.badge) + '</span></div></header>';
  }

  function hero(p, base, theme) {
    var h = p.hero;
    return '<section aria-label="이달 전체 프로모션" class="hero">' +
      '<div class="hero-topbar"><span class="eyebrow">' + esc(h.eyebrow) + '</span><span>' + esc(h.sub) + '</span></div>' +
      ((theme && theme.heroDecor) || '') +
      '<div class="banner-frame">' + picture(base, h.image, { cls: 'banner-image', pictureCls: 'picture', eager: true }) + '</div>' +
      '<div class="hero-bottom"><strong>' + esc(h.bottomTitle) + '</strong><span>' + esc(h.bottomText) + '</span></div></section>';
  }

  function quicklinks(p) {
    return '<div class="ornament-line"><span aria-hidden="true">✦</span><b>' + esc(p.divider) + '</b><span aria-hidden="true">✦</span></div>' +
      '<nav aria-label="프로모션 바로가기" class="quicklinks">' + p.quicklinks.map(function (q) {
        return '<a href="' + esc(q.href) + '"><span>' + esc(q.label) + '</span><span class="ico">' + esc(q.icon) + '</span></a>';
      }).join('') + '</nav>';
  }

  function sectionHeading(kicker, title, desc, ornament) {
    return '<div class="section-heading"><div><span class="section-kicker">' + esc(kicker) + '</span><h2>' + esc(title) + '</h2>' +
      (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div><span aria-hidden="true" class="ornament">' + esc(ornament || '✦') + '</span></div>';
  }

  function launch(p, base) {
    var l = p.launch;
    if (!l) return '';
    return '<section class="section launch-section" id="actyon-launch">' + sectionHeading(l.kicker, l.title, l.desc) +
      '<div class="launch-banner">' + picture(base, l.image, { cls: 'banner-image', pictureCls: 'picture', maxw: 700 }) + '</div>' + launchTable(l) + '</section>';
  }
  function launchTable(l) {
    if (!l.rows || !l.rows.length) return '';
    var rows = l.rows.map(function(r){return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>100만원 <small>(분납 가능)</small></td></tr>';}).join('');
    return '<div class="ns-shell actyon-list"><span class="ns-over">ACTYON HYBRID · S8</span><h2>액티언 하이브리드 옵션별 렌트료 안내</h2><p>총 ' + l.rows.length + '가지 옵션 구성 · 연간 약정 30,000km</p><div class="ns-highlights"><div>월 렌트료<strong>684,000원부터</strong></div><div>보증금<strong>100만원 (분납 가능)</strong></div></div><details><summary>전체 ' + l.rows.length + '가지 옵션 확인하기</summary><div class="ns-table actyon-table" tabindex="0" aria-label="액티언 옵션별 렌트료"><table><thead><tr><th>옵션</th><th>외장 색상</th><th>월 렌트료</th><th>보증금</th></tr></thead><tbody>' + rows + '</tbody></table></div></details><p>' + esc(l.tableNote) + '</p></div>';
  }
  function featured(p, base) {
    var f = p.featured;
    var cards = f.cards.map(function (c) {
      var wide = c.layout === 'wide';
      var cls = 'promo-card ' + (wide ? 'wide' : 'square' + (c.tone ? ' tone-' + c.tone : ''));
      var head = wide
        ? '<header aria-label="' + esc(c.headerLabel || '') + '" class="card-header wide-header">' +
          '<div class="wide-brand"><span aria-hidden="true" class="wide-brand-icon">' + esc(c.brand.icon) + '</span><div><span class="wide-brand-name">' +
          esc(c.brand.name) + '</span><small>' + esc(c.brand.small) + '</small></div></div>' +
          '<div class="wide-title"><h3>' + c.titleHtml + '</h3></div><span class="chip">' + esc(c.chip) + '</span></header>'
        : '<header class="card-header"><div><small>' + esc(c.kicker) + '</small><h3>' + esc(c.title) + '</h3></div><span class="chip">' + esc(c.chip) + '</span></header>';
      return '<article class="' + cls + '"' + (c.id ? ' id="' + esc(c.id) + '"' : '') + '>' + head +
        '<div class="banner-holder">' + picture(base, c.image, { cls: 'banner-image', pictureCls: 'picture' }) + '</div>' +
        '<div class="card-footer"><span>' + esc(c.footerLeft) + '</span><b>' + esc(c.footerRight) + '</b></div></article>';
    }).join('');
    return '<section class="section" id="featured">' + sectionHeading(f.kicker, f.title, f.desc) + '<div class="card-grid">' + cards + '</div></section>';
  }

  function newcar(p, base) {
    var n = p.newcar, total = n.rows.length;
    var rows = n.rows.map(function (r) {
      return '<tr data-maker="' + esc(r[0]) + '"><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' +
        esc(r[3]) + '</td><td>' + esc(r[4]) + '</td><td>' + esc(r[5]) + '</td></tr>';
    }).join('');
    return '<section aria-labelledby="' + n.titleId + '" class="section" id="' + n.id + '">' +
      picture(base, n.image, { cls: 'ns-banner', pictureCls: 'ns-responsive-banner' }) +
      '<div class="ns-shell"><span class="ns-over">' + esc(n.overline) + '</span><h2 id="' + n.titleId + '">' + esc(n.title) + '</h2>' +
      n.lines.map(function (l) { return '<p>' + esc(fill(l, total)) + '</p>'; }).join('') +
      '<div class="ns-highlights">' + n.highlights.map(function (h) { return '<div>' + esc(h.label) + '<strong>' + esc(h.value) + '</strong></div>'; }).join('') + '</div>' +
      '<details><summary>' + esc(fill(n.toggleLabel, total)) + '</summary><div class="ns-controls">' +
      '<input aria-label="차종 검색" id="ns-search" placeholder="' + esc(n.searchPlaceholder) + '" type="search"/>' +
      '<select aria-label="제조사" id="ns-maker"><option value="">전체 제조사</option>' + n.makers.map(function (m) { return '<option>' + esc(m) + '</option>'; }).join('') + '</select></div>' +
      '<p aria-live="polite" id="ns-count">' + esc(fill(n.countLabel, total)) + '</p>' +
      '<div aria-label="차종별 월 대여료 할인 목록" class="ns-table" tabindex="0"><table><thead><tr><th>제조사</th><th>차종·트림·연식</th><th>대수</th><th>월 인하금액</th><th>기존 월 대여료</th><th>특가 월 대여료</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p>' + esc(n.tableNote) + '</p></details><p>' + esc(n.bottomNote) + '</p></div></section>';
  }

  function rerent(p, base) {
    var r = p.rerent;
    return '<section aria-label="' + esc(r.label) + '" class="section" id="dec-rerent-spot"><div class="rerent-spot-card">' +
      picture(base, r.image, { maxw: 650 }) + '</div></section>';
  }

  function deposit(p) {
    var d = p.deposit, total = d.rows.length;
    return '<section aria-labelledby="deposit-title" class="section" id="deposit-guide"><div class="deposit-shell">' +
      '<div class="deposit-topline"><span class="deposit-overline">' + esc(d.overline) + '</span><span class="deposit-count">' + esc(fill(d.countLabel, total)) + '</span></div>' +
      '<h2 id="deposit-title">' + esc(d.title) + '</h2><p class="deposit-lead">' + esc(d.lead) + '</p>' +
      '<div aria-label="대표 차종 신차 보증금" class="deposit-featured">' + d.featured.map(function (f) {
        return '<div class="deposit-feature"><span class="label">' + esc(f.label) + '</span><span class="name">' + esc(f.name) + '</span><span class="amount">' + esc(f.amount) + '</span></div>';
      }).join('') + '</div>' +
      '<button aria-controls="deposit-details" aria-expanded="false" class="deposit-toggle" id="deposit-toggle" type="button"><span id="deposit-toggle-text">' + esc(fill(d.toggleLabel, total)) + '</span> <span aria-hidden="true" class="arrow">⌄</span></button>' +
      '<div class="deposit-content" hidden="" id="deposit-details"><div class="deposit-controls">' +
      '<input aria-label="차종 검색" id="deposit-search" placeholder="' + esc(d.searchPlaceholder) + '" type="search"/>' +
      '<select aria-label="차급 선택" id="deposit-category"><option value="">전체 차급</option></select>' +
      '<div aria-label="차량 유형" class="deposit-segment" role="group"><button aria-pressed="true" data-type="both" type="button">전체 비교</button><button aria-pressed="false" data-type="new" type="button">신차</button><button aria-pressed="false" data-type="rerent" type="button">재렌트</button></div></div>' +
      '<p aria-live="polite" class="deposit-results" id="deposit-results"></p>' +
      '<div class="deposit-table-wrap"><table><thead id="deposit-head"></thead><tbody id="deposit-body"></tbody></table></div>' +
      '<p class="deposit-caveat">' + d.caveats.map(esc).join('<br/>') + '</p></div></div></section>';
  }

  function extra(p, base) {
    var e = p.extra;
    return '<section class="section extra" id="additional">' + sectionHeading(e.kicker, e.title, e.desc, e.ornament) +
      '<div class="extra-card">' + picture(base, e.image, { pictureCls: 'picture' }) + '</div></section>';
  }

  /* 검색·필터 동작 */
  function bindNewcar() {
    var root = document.getElementById('newcar-special');
    if (!root) return;
    var q = root.querySelector('#ns-search'), m = root.querySelector('#ns-maker'), count = root.querySelector('#ns-count');
    var rows = Array.prototype.slice.call(root.querySelectorAll('tbody tr'));
    var label = window.PROMO.newcar.countLabel;
    function filter() {
      var term = q.value.toLowerCase().replace(/\s+/g, ''), n = 0;
      rows.forEach(function (r) {
        r.hidden = !!((m.value && r.dataset.maker !== m.value) || !r.textContent.toLowerCase().replace(/\s+/g, '').includes(term));
        if (!r.hidden) n++;
      });
      count.textContent = fill(label, n);
    }
    q.addEventListener('input', filter);
    m.addEventListener('change', filter);
  }

  function bindDeposit() {
    var d = window.PROMO.deposit;
    var all = d.rows.map(function (r) { return { category: r[0], name: r[1], new: r[2], rerent: r[3], note: r[4] || '' }; });
    var toggle = document.getElementById('deposit-toggle'), details = document.getElementById('deposit-details');
    var toggleText = document.getElementById('deposit-toggle-text');
    var search = document.getElementById('deposit-search'), cat = document.getElementById('deposit-category');
    var body = document.getElementById('deposit-body'), head = document.getElementById('deposit-head');
    var count = document.getElementById('deposit-results'), mode = 'both';
    var seen = {};
    all.forEach(function (x) {
      if (seen[x.category]) return;
      seen[x.category] = 1;
      var o = document.createElement('option'); o.value = x.category; o.textContent = x.category; cat.append(o);
    });
    function render() {
      var q = search.value.trim().toLocaleLowerCase('ko-KR');
      var rows = all.filter(function (x) { return (!cat.value || x.category === cat.value) && x.name.toLocaleLowerCase('ko-KR').includes(q); });
      count.textContent = '검색 결과 ' + rows.length + '개 차종 / 전체 ' + all.length + '개 차종';
      head.innerHTML = '<tr><th scope="col">차종</th>' + (mode !== 'rerent' ? '<th scope="col" class="num">신차 보증금</th>' : '') + (mode !== 'new' ? '<th scope="col" class="num">재렌트 보증금</th>' : '') + '</tr>';
      body.innerHTML = rows.length ? rows.map(function (x) {
        return '<tr><td><span class="deposit-class">' + esc(x.category) + '</span><span class="deposit-name">' + esc(x.name) + '</span>' +
          (x.note ? '<span class="deposit-note">' + esc(x.note) + '</span>' : '') + '</td>' +
          (mode !== 'rerent' ? '<td class="num">' + x.new + '만원</td>' : '') + (mode !== 'new' ? '<td class="num">' + x.rerent + '만원</td>' : '') + '</tr>';
      }).join('') : '<tr><td class="deposit-none" colspan="3">조건에 맞는 차량이 없습니다.</td></tr>';
    }
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      details.hidden = expanded;
      toggleText.textContent = expanded ? fill(d.toggleLabel, all.length) : d.toggleLabelOpen;
      if (!expanded) render();
    });
    search.addEventListener('input', render);
    cat.addEventListener('change', render);
    document.querySelectorAll('#deposit-guide [data-type]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.type;
        document.querySelectorAll('#deposit-guide [data-type]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        render();
      });
    });
    render();
  }

  window.renderPromo = function (p, base) {
    if (p.customJanuary) {
      document.title = p.title;
      var description = document.querySelector('meta[name="description"]');
      if (description) description.content = p.description;
      var target = document.getElementById('promo-main');
      target.innerHTML = '<iframe id="hq-january-promo" title="2027년 1월 고객 프로모션" src="' +
        base + 'promotion.html?embed=1" loading="eager" scrolling="no" style="display:block;width:100%;height:2200px;border:0;overflow:hidden;border-radius:14px"></iframe>';
      var frame = document.getElementById('hq-january-promo');
      window.addEventListener('message', function (event) {
        if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
        var d=event.data;
        if (!d || d.type !== 'harmony-january-content-height') return;
        var height=Number(d.height);
        if (Number.isFinite(height) && height >= 200 && height <= 30000 &&
            Math.abs(frame.getBoundingClientRect().height-height)>3) {
          frame.style.height=Math.ceil(height)+'px';
        }
      });
      document.getElementById('promo-notice').textContent='';
      document.getElementById('promo-footer').innerHTML =
        '<span>2027 JANUARY PROMOTION</span><span>하모니렌트카</span>';
      return;
    }

    var theme = window.PROMO_THEME;
    document.title = p.title;
    var meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = p.description;
    var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = p.themeColor;

    document.getElementById('promo-main').innerHTML =
      header(p) + hero(p, base, theme) + quicklinks(p) + launch(p, base) + featured(p, base) + newcar(p, base) + rerent(p, base) + deposit(p) + extra(p, base);
    document.getElementById('promo-notice').innerHTML = '<b>유의사항</b> · ' + esc(p.notice);
    document.getElementById('promo-footer').innerHTML = '<span>' + esc(p.footer.left) + '</span><span>' + esc(p.footer.right) + '</span>';

    bindNewcar();
    bindDeposit();
    if (theme && theme.init) theme.init();
    window.dispatchEvent(new Event('resize')); // iframe 높이 재계산
  };
})();
