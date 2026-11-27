
(async () => {
  'use strict';

  const ORIGIN = location.origin;

  if (!['letterboxd.com', 'www.letterboxd.com'].includes(location.hostname)) {
    alert('open letterboxd.com before running this checker.');
    return;
  }

  const username = (prompt('letterboxd username:', '') || '')
    .trim().replace(/^@/, '').toLowerCase();

  if (!/^[a-z0-9_]{1,35}$/.test(username)) {
    alert('enter a valid letterboxd username.');
    return;
  }

  window.__lbSupporterStop?.();

  const host = document.createElement('div');
  host.id = 'lb-supporters-console';
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
  document.documentElement.append(host);

  const root = host.attachShadow({ mode: 'open' });

  const css = `
    :host {
      all: initial;
      color-scheme: light;
      --pink: #fff0f5;
      --paper: #fffafd;
      --ink: #584652;
      --muted: #856e7c;
      --line: #ebd6e0;
      --rose: #e8c5d6;
      --lilac: #eee7f8;
      --sage: #e6f0e9;
      --peach: #f9e9df;
      font: 13px/1.65 'Archivo', Arial, sans-serif;
    }

    * { box-sizing: border-box; }

    button, input {
      font-family: 'Archivo', Arial, sans-serif;
    }

    .page {
      position: absolute;
      inset: 0;
      overflow: auto;
      background: var(--pink);
      color: var(--ink);
      text-transform: lowercase;
      -webkit-font-smoothing: antialiased;
      padding: 34px 18px 65px;
    }

    .wrap {
      max-width: 1080px;
      margin: 0 auto;
    }

    h1, h2 {
      font-family: 'Elsie', Georgia, serif !important;
      font-weight: 400 !important;
      color: #76556a !important;
    }

    h1 {
      font-size: clamp(36px, 5vw, 58px) !important;
      line-height: 1.16 !important;
      letter-spacing: -.6px;
      margin: 6px 0 12px !important;
    }

    h2 {
      font-size: 25px !important;
      margin: 0 0 12px !important;
    }

    p {
      margin: 8px 0;
      color: #776171;
    }

    .eyebrow {
      font-size: 11px;
      letter-spacing: .18em;
      color: #986f85;
    }

    .top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 15px;
    }

    .features {
      display: flex;
      gap: 7px;
      flex-wrap: wrap;
      margin: 9px 0 18px;
    }

    .features span {
      font-size: 11px;
      border: 1px solid #ebd4df;
      border-radius: 999px;
      background: #fff8fb;
      color: #735a68;
      padding: 5px 10px;
    }

    .features span:nth-child(2) { background: var(--lilac); }
    .features span:nth-child(3) { background: var(--sage); }
    .features span:nth-child(4) { background: var(--peach); }

    .panel {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 20px 23px;
      margin: 16px 0;
      box-shadow: 0 2px 8px #6c385008;
    }

    button {
      border: 1px solid #dfbece;
      border-radius: 7px;
      background: #f1dfe9;
      color: #624757;
      padding: 10px 14px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.3;
    }

    button:hover { background: #ead0de; }
    button:disabled { opacity: .5; cursor: not-allowed; }

    .close {
      background: #fffafd;
      border-color: var(--line);
      white-space: nowrap;
    }

    .actions {
      display: flex;
      gap: 9px;
      align-items: center;
      flex-wrap: wrap;
      margin: 12px 0;
    }

    .muted { color: var(--muted); }
    .small { font-size: 12px; }
    .caption { font-size: 11px; color: #947989; }

    .bar {
      height: 6px;
      background: #f1dee8;
      overflow: hidden;
      border-radius: 30px;
      margin: 15px 0 8px;
    }

    .fill {
      width: 0%;
      height: 100%;
      background: #c5a7d7;
      transition: width .2s;
    }

    .summary {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      margin: 16px 0;
    }

    .stat {
      background: #f5e8ee;
      border: 1px solid #e8d5df;
      border-radius: 9px;
      padding: 14px 16px;
    }

    .stat:nth-child(2) { background: var(--lilac); }
    .stat:nth-child(3) { background: var(--sage); }
    .stat:nth-child(4) { background: var(--peach); }

    .stat strong {
      display: block;
      font-size: 26px;
      color: #604858;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .stat span {
      font-size: 11px;
      color: #806977;
    }

    .tabs {
      display: flex;
      gap: 3px;
      flex-wrap: wrap;
      border-bottom: 1px solid var(--line);
      margin: 0 0 14px;
    }

    .tabs button {
      background: transparent;
      border: 0;
      border-radius: 0;
      padding: 10px 13px 12px;
      font-size: 12px;
      color: #957989;
      font-weight: 400;
      position: relative;
    }

    .tabs button.active {
      color: #66465c;
      font-weight: 600;
    }

    .tabs button.active:after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 11px;
      right: 11px;
      height: 2px;
      background: #be8ea9;
    }

    .search {
      width: min(360px, 100%);
      min-height: 40px;
      background: #fff;
      color: var(--ink);
      border: 1px solid #ddc9d5;
      border-radius: 7px;
      padding: 9px 12px;
      outline: none;
      font-size: 12px;
    }

    .search:focus {
      outline: 2px solid #e6bccf;
      outline-offset: 1px;
    }

    .scroll {
      max-height: 62vh;
      overflow: auto;
      border: 1px solid var(--line);
      border-radius: 9px;
      background: #fff;
    }

    table {
      border-collapse: collapse;
      width: 100%;
      min-width: 640px;
      table-layout: fixed;
      font-size: 12px;
    }

    th {
      position: sticky;
      top: 0;
      background: #f7e9f0;
      color: #7e6172;
      font-size: 11px;
      font-weight: 600;
      text-align: left;
      padding: 11px 9px;
    }

    td {
      padding: 11px 9px;
      border-top: 1px solid #f1e4eb;
      vertical-align: top;
      overflow-wrap: anywhere;
    }

    tbody tr:nth-child(even) { background: #fffafd; }

    .idx {
      width: 45px;
      text-align: center;
      color: #9c8292;
    }

    .number {
      width: 110px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    .statuscol { width: 135px; }
    .linkscol { width: 155px; }
    .account { width: 210px; }

    a {
      color: #895a78;
      text-decoration: none;
    }

    a:hover { text-decoration: underline; }

    details { margin-top: 5px; }

    summary {
      color: #966d83;
      cursor: pointer;
      font-size: 11px;
    }

    details div { margin: 7px 0 3px; }

    .ok { color: #5d886a; }
    .warn { color: #926879; }

    .note {
      background: #f6ebf2;
      border-left: 3px solid #d5b4cc;
      border-radius: 3px 8px 8px 3px;
      padding: 11px 14px;
      color: #825e75;
      font-size: 12px;
      margin: 13px 0;
    }

    .foot {
      color: #9a8291;
      font-size: 11px;
      padding-top: 13px;
      margin-top: 22px;
      border-top: 1px solid var(--line);
    }

    @media (max-width: 700px) {
      .page { padding: 20px 10px 44px; }
      .panel { padding: 14px 12px; }
      .summary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .tabs button { padding: 9px; }
      .top h1 { font-size: 34px !important; }
    }
  `;

  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement('style');
    style.textContent = css;
    root.append(style);
  }

  const fonts = document.createElement('link');
  fonts.rel = 'stylesheet';
  fonts.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Elsie:wght@400;900&display=swap';
  root.append(fonts);

  const layout = document.createElement('div');

  layout.innerHTML = `
    <section class="page">
      <div class="wrap">

        <header class="top">
          <div>
            <div class="eyebrow">letterboxd</div>
            <h1>@${username} / review supporters</h1>
          </div>
          <button id="close" class="close">close ×</button>
        </header>

        <div class="features">
          <span>public review likes</span>
          <span>repeat supporters</span>
          <span>direct letterboxd scan</span>
          <span>csv + html</span>
        </div>

        <section class="panel">
          <b id="stage">finding reviews…</b>
          <p id="detail" class="small muted">reading public letterboxd pages</p>
          <div class="bar"><div class="fill" id="fill"></div></div>
          <div class="actions">
            <button id="stop">stop scan</button>
            <span id="progress" class="caption">starting…</span>
          </div>
        </section>

        <section class="summary">
          <div class="stat">
            <strong id="review-count">0</strong>
            <span>reviews found</span>
          </div>
          <div class="stat">
            <strong id="supporter-count">0</strong>
            <span>unique supporters</span>
          </div>
          <div class="stat">
            <strong id="repeat-count">0</strong>
            <span>repeat supporters</span>
          </div>
          <div class="stat">
            <strong id="complete-count">0</strong>
            <span>lists complete</span>
          </div>
        </section>

        <div class="note">
          each account counts once per review. unavailable liker pages
          are marked partial rather than counted as zero.
        </div>

        <section class="panel">
          <nav class="tabs" id="tabs"></nav>
          <div class="actions">
            <input id="search" class="search" type="search"
              placeholder="search usernames or movies…">
            <button id="csv">export csv</button>
            <button id="html">export html</button>
          </div>

          <p id="count" class="caption">finding reviews…</p>

          <div class="scroll">
            <table>
              <thead id="head"></thead>
              <tbody id="rows">
                <tr><td>reading public pages…</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <p class="foot">
          unofficial letterboxd checker · runs inside letterboxd ·
          no third-party page relays
        </p>

      </div>
    </section>
  `;

  root.append(layout);

  const el = id => root.getElementById(id);

  const escapeHTML = v => String(v ?? '').replace(/[&<>"']/g,
    ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch])
  );

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const tabs = [
    ['frequent', '1 · frequent supporters'],
    ['all', '2 · all supporters'],
    ['reviews', '3 · review breakdown'],
    ['unverified', '4 · unverified lists']
  ];

  let cancelled = false;
  let active = 'frequent';
  let search = '';
  let reviews = [];
  let supporters = [];
  let processed = 0;

  const close = () => {
    cancelled = true;
    host.remove();
    delete window.__lbSupporterStop;
  };

  window.__lbSupporterStop = close;

  el('close').onclick = close;

  el('stop').onclick = () => {
    cancelled = true;
    el('stop').disabled = true;
    el('stage').textContent = 'scan stopped';
    el('detail').textContent = 'partial results are available';
    render();
  };

  el('search').oninput = e => {
    search = e.target.value.toLowerCase().trim();
    render();
  };

  const absolute = path => new URL(path, ORIGIN);

  async function getPage(path) {
    if (cancelled) throw Error('scan stopped');

    const url = absolute(path);

    if (url.origin !== ORIGIN)
      throw Error('unexpected external url');

    const response = await fetch(url.href, {
      credentials: 'same-origin'
    });

    if (!response.ok)
      throw Error('HTTP ' + response.status);

    const html = await response.text();

    if (/cf-challenge|cf-turnstile|challenge-platform|verify you are human/i.test(html.slice(0, 5000)))
      throw Error('letterboxd access challenge');

    await sleep(800);

    return new DOMParser().parseFromString(html, 'text/html');
  }

  function nextPage(doc, prefix) {
    const options = [...doc.querySelectorAll(
      'a.paginate-next,a.next,a[rel="next"],.pagination .next'
    )];

    for (const a of options) {
      try {
        const u = absolute(a.getAttribute('href'));

        if (u.origin === ORIGIN && u.pathname.startsWith(prefix))
          return u.pathname + u.search;
      } catch {}
    }

    return null;
  }

  function findReviews(doc) {
    let cards = [...doc.querySelectorAll(
      'li.film-detail,article.film-detail,' +
      'li.production-viewing,article.production-viewing,' +
      'li.js-production-viewing,article.js-production-viewing,' +
      '.film-detail-content'
    )];

    cards = cards.filter(c =>
      !cards.some(other => other !== c && other.contains(c))
    );

    if (!cards.length) {
      cards = [...doc.querySelectorAll(
        '#content h2 a[href],main h2 a[href]'
      )].map(a => a.closest('li,article') || a.parentElement);
    }

    const found = new Map();

    for (const card of cards) {
      const links = [...card.querySelectorAll('a[href]')];
      const title = card.querySelector('h2,h3')?.textContent.trim();

      for (const a of links) {
        let path;

        try {
          path = absolute(a.getAttribute('href')).pathname;
        } catch {
          continue;
        }

        const pattern = new RegExp(
          '^/' + username + '/film/[a-z0-9-]+/(?:[0-9]+/)?$', 'i'
        );

        if (!pattern.test(path) || found.has(path))
          continue;

        const likesPath = path + 'likes/';

        const likeAnchor = links.find(x => {
          try {
            return absolute(x.getAttribute('href')).pathname === likesPath;
          } catch {
            return false;
          }
        });

        const raw = String(
          likeAnchor?.getAttribute('data-count') ||
          likeAnchor?.textContent || ''
        ).replace(/,/g, '').trim();

        const expected = /^\d+(?:\s+likes?)?$/i.test(raw)
          ? parseInt(raw, 10)
          : null;

        found.set(path, {
          url: ORIGIN + path,
          likesPath,
          title: title || path.split('/')[3].replace(/-/g, ' '),
          expected,
          people: [],
          status: 'waiting',
          issue: ''
        });
      }
    }

    return [...found.values()];
  }

  function parseMembers(doc) {
    const found = new Map();

    const selectors = [
      'table.person-table .name-heading a[href]',
      'table.members-table .name-heading a[href]',
      '.table-person h3 a[href]',
      '.person-summary .name-heading a[href]',
      '.person-summary a.name[href]',
      '.member-table .name-heading a[href]'
    ];

    for (const a of doc.querySelectorAll(selectors.join(','))) {
      let path;

      try {
        path = absolute(a.getAttribute('href')).pathname;
      } catch {
        continue;
      }

      const match = path.match(/^\/([a-z0-9_]{1,35})\/$/i);

      if (!match || match[1].toLowerCase() === username)
        continue;

      const name = match[1].toLowerCase();

      found.set(name, {
        username: name,
        name: a.textContent.trim() || name
      });
    }

    return [...found.values()];
  }

  function recount() {
    const map = new Map();

    for (const review of reviews) {
      for (const member of review.people) {
        if (!map.has(member.username)) {
          map.set(member.username, {
            ...member,
            liked: []
          });
        }

        const item = map.get(member.username);

        if (!item.liked.some(x => x.url === review.url))
          item.liked.push(review);
      }
    }

    supporters = [...map.values()].sort(
      (a, b) =>
        b.liked.length - a.liked.length ||
        a.username.localeCompare(b.username)
    );

    el('review-count').textContent =
      reviews.length.toLocaleString();

    el('supporter-count').textContent =
      supporters.length.toLocaleString();

    el('repeat-count').textContent =
      supporters.filter(x => x.liked.length > 1).length.toLocaleString();

    el('complete-count').textContent =
      reviews.filter(x => x.status === 'complete').length.toLocaleString();
  }

  function render() {
    recount();

    const nav = el('tabs');
    nav.innerHTML = '';

    for (const [key, label] of tabs) {
      const b = document.createElement('button');

      b.textContent = label;
      b.className = key === active ? 'active' : '';

      b.onclick = () => {
        active = key;
        render();
      };

      nav.append(b);
    }

    const reviewMode =
      active === 'reviews' || active === 'unverified';

    let data = reviewMode
      ? reviews.filter(r =>
          active === 'reviews' ||
          (r.status !== 'complete' && r.status !== 'waiting')
        )
      : supporters.filter(x =>
          active === 'all' || x.liked.length >= 2
        );

    data = data.filter(x => (
      reviewMode
        ? x.title + ' ' + x.url
        : x.username + ' ' + x.name + ' ' +
          x.liked.map(r => r.title).join(' ')
    ).toLowerCase().includes(search));

    el('count').textContent =
      data.length + (reviewMode ? ' reviews shown' : ' accounts shown');

    el('head').innerHTML = reviewMode
      ? `<tr>
          <th class="idx">#</th>
          <th>movie / review</th>
          <th class="number">reported likes</th>
          <th class="number">likers found</th>
          <th class="statuscol">result</th>
          <th class="linkscol">liker list</th>
        </tr>`
      : `<tr>
          <th class="idx">#</th>
          <th class="account">account</th>
          <th class="number">reviews liked</th>
          <th>reviews they liked</th>
        </tr>`;

    el('rows').innerHTML = data.length
      ? data.map((x, i) => {

          if (reviewMode) {
            const count = x.people.length
              ? x.people.length
              : (x.status === 'waiting' ? '—' : 0);

            const statusClass =
              x.status === 'complete' ? 'ok' : 'warn';

            return `
              <tr>
                <td class="idx">${i + 1}</td>
                <td>
                  <a href="${escapeHTML(x.url)}"
                     target="_blank" rel="noopener">
                    ${escapeHTML(x.title)}
                  </a>
                  ${x.issue
                    ? `<div class="caption">${escapeHTML(x.issue)}</div>`
                    : ''}
                </td>
                <td class="number">${x.expected ?? '—'}</td>
                <td class="number">${count}</td>
                <td class="${statusClass}">${escapeHTML(x.status)}</td>
                <td>
                  <a href="${escapeHTML(ORIGIN + x.likesPath)}"
                     target="_blank" rel="noopener">liker list</a>
                </td>
              </tr>`;
          }

          const links = x.liked.map(r => `
            <div>
              <a href="${escapeHTML(r.url)}"
                 target="_blank" rel="noopener">
                ${escapeHTML(r.title)}
              </a>
            </div>
          `).join('');

          return `
            <tr>
              <td class="idx">${i + 1}</td>
              <td>
                <a href="${escapeHTML(ORIGIN + '/' + x.username + '/')}"
                   target="_blank" rel="noopener">
                  @${escapeHTML(x.username)}
                </a>
              </td>
              <td class="number">${x.liked.length}</td>
              <td>
                <details>
                  <summary>show ${x.liked.length} reviews</summary>
                  ${links}
                </details>
              </td>
            </tr>`;
        }).join('')
      : '<tr><td colspan="6" class="muted">no matching results</td></tr>';
  }

  function download(contents, filename, mime) {
    const uri = URL.createObjectURL(
      new Blob([contents], { type: mime })
    );

    const a = document.createElement('a');
    a.href = uri;
    a.download = filename;

    root.append(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(uri), 15000);
  }

  el('csv').onclick = () => {
    const rows = [
      ['account', 'reviews_liked', 'review_urls'],
      ...supporters.map(s => [
        s.username,
        s.liked.length,
        s.liked.map(r => r.url).join(' | ')
      ])
    ];

    const quoted = v =>
      '"' + String(v ?? '').replace(/"/g, '""') + '"';

    download(
      '\ufeff' + rows.map(r => r.map(quoted).join(',')).join('\r\n'),
      `letterboxd_${username}_review_supporters.csv`,
      'text/csv;charset=utf-8'
    );
  };

  el('html').onclick = () => {
    const report = `
      <!doctype html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>@${username} / review supporters</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Elsie:wght@400;900&display=swap');
          body {background:#fff0f5;color:#584652;font:13px/1.6 Archivo,Arial,sans-serif;text-transform:lowercase;max-width:980px;margin:32px auto;padding:15px}
          h1 {font:400 42px Elsie,Georgia,serif;color:#76556a}
          table {width:100%;border-collapse:collapse;background:#fff}
          th,td {padding:11px;border-bottom:1px solid #ebd6e0;text-align:left}
          th {background:#f7e9f0}
          a {color:#895a78}
        </style>
      </head>
      <body>
        <h1>@${username} / review supporters</h1>
        <p>${reviews.length} reviews · ${supporters.length} supporters ·
        ${reviews.filter(r => r.status === 'complete').length} complete lists</p>
        <table>
          <thead>
            <tr>
              <th>account</th>
              <th>reviews liked</th>
              <th>review links</th>
            </tr>
          </thead>
          <tbody>
            ${supporters.map(s => `
              <tr>
                <td>
                  <a href="${escapeHTML(ORIGIN + '/' + s.username + '/')}">
                    @${escapeHTML(s.username)}
                  </a>
                </td>
                <td>${s.liked.length}</td>
                <td>${s.liked.map(r => `
                  <a href="${escapeHTML(r.url)}">
                    ${escapeHTML(r.title)}
                  </a>
                `).join(' · ')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    download(
      report,
      `letterboxd_${username}_review_supporters.html`,
      'text/html;charset=utf-8'
    );
  };

  render();

  try {
    const reviewMap = new Map();
    const visited = new Set();

    let path = '/' + username + '/reviews/films/';

    while (
      path &&
      !cancelled &&
      !visited.has(path) &&
      visited.size < 500
    ) {
      visited.add(path);

      el('stage').textContent = 'finding reviews…';
      el('detail').textContent =
        'reading account review page ' + visited.size;

      const doc = await getPage(path);
      const entries = findReviews(doc);

      if (!entries.length) break;

      for (const review of entries) {
        if (!reviewMap.has(review.url))
          reviewMap.set(review.url, review);
      }

      reviews = [...reviewMap.values()];
      render();

      path = nextPage(doc, '/' + username + '/reviews/films/');
    }

    for (const r of reviews) {
      if (cancelled) break;

      processed++;

      el('stage').textContent = 'scanning liker lists…';
      el('detail').textContent = r.title;
      el('progress').textContent =
        processed + ' / ' + reviews.length + ' reviews';

      el('fill').style.width =
        Math.round((processed - 1) / reviews.length * 100) + '%';

      if (r.expected === 0) {
        r.status = 'complete';
        render();
        continue;
      }

      const people = new Map();
      const signatures = new Set();
      const problems = [];

      let maxPages = Math.max(
        1,
        Math.ceil((r.expected || 1) / 25)
      );

      for (
        let pageNo = 1;
        pageNo <= maxPages && pageNo <= 200 && !cancelled;
        pageNo++
      ) {
        try {
          const doc = await getPage(
            r.likesPath +
            (pageNo === 1 ? '' : 'page/' + pageNo + '/')
          );

          const members = parseMembers(doc);

          if (!members.length || members.length > 25)
            throw Error('member list not readable');

          const signature = members
            .map(m => m.username)
            .sort()
            .join('|');

          if (signatures.has(signature))
            throw Error('duplicate page');

          signatures.add(signature);

          for (const m of members)
            people.set(m.username, m);

          if (
            r.expected === null &&
            members.length === 25 &&
            nextPage(doc, r.likesPath) &&
            pageNo === maxPages
          ) {
            maxPages++;
          }

        } catch (error) {
          problems.push('page ' + pageNo + ': ' + error.message);
        }
      }

      r.people = [...people.values()];

      if (cancelled) {
        r.status = 'partial';
      } else if (problems.length) {
        r.status = r.people.length ? 'partial' : 'unverified';
      } else if (
        r.expected !== null &&
        r.people.length !== r.expected
      ) {
        r.status = 'partial';
      } else {
        r.status = 'complete';
      }

      r.issue = problems.join(' · ') ||
        (r.status === 'partial' && r.expected !== null
          ? 'found ' + r.people.length +
            ' of ' + r.expected + ' reported likers'
          : '');

      render();

      el('fill').style.width =
        Math.round(processed / reviews.length * 100) + '%';
    }

    el('stage').textContent =
      cancelled ? 'scan stopped' : 'scan finished';

    el('detail').textContent =
      reviews.filter(r => r.status === 'complete').length +
      ' of ' + reviews.length + ' liker lists complete';

    el('progress').textContent =
      processed + ' / ' + reviews.length + ' reviews';

    if (!cancelled)
      el('fill').style.width = '100%';

    el('stop').disabled = true;
    render();

  } catch (error) {
    el('stage').textContent = 'scan interrupted';
    el('detail').textContent = error.message;
    el('stop').disabled = true;
    render();
  }
})();
