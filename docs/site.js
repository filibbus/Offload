// Wharf website (was Offload): fills the download buttons and patch notes from GitHub Releases.
// If GitHub can't be reached (or the hourly API limit is hit), every button still links to the Releases page.
(() => {
  const REPO = 'filibbus/wharf';
  const RELEASES = `https://github.com/${REPO}/releases`;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Small, safe markdown: everything is escaped first, then headings, lists, bold, code and https links.
  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  }
  function md(text) {
    const out = []; let list = false;
    const close = () => { if (list) { out.push('</ul>'); list = false; } };
    for (const raw of String(text || '').replace(/\r/g, '').split('\n')) {
      const line = raw.trimEnd();
      let m;
      if (!line.trim()) { close(); continue; }
      if ((m = line.match(/^#{1,6}\s+(.*)$/))) { close(); out.push(`<h4>${inline(m[1])}</h4>`); continue; }
      if ((m = line.match(/^\s*[-*]\s+(.*)$/))) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(m[1])}</li>`); continue; }
      if (/^-{3,}$/.test(line)) { close(); continue; }
      close(); out.push(`<p>${inline(line)}</p>`);
    }
    close();
    return out.join('');
  }

  const onPhone = /iPhone|iPad|iPod|Android/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1); // iPad says "Mac" too

  const mb = (bytes) => `${Math.round(bytes / 1048576)} MB`;
  const date = (iso) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  // v0.2.0-beta.1 → "0.2.0 beta 1"
  const version = (r) => r.tag_name.replace(/^v/, '').replace(/-([a-z]+)\.?(\d*)$/i, (_, w, n) => ` ${w}${n ? ` ${n}` : ''}`);
  // The release text ends with download links and a bug link for GitHub's page; the site has its own.
  const notesOnly = (body) => String(body || '').split(/\n-{3,}\s*\n/)[0];

  function detectOS() {
    if (onPhone) return null;
    const ua = navigator.userAgent;
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/Win/i.test(plat) || /Windows/i.test(ua)) return 'win';
    if (/Mac/i.test(plat) || /Mac OS X/i.test(ua)) {
      return 'mac-arm64'; // Browsers don't reveal Apple silicon vs Intel reliably; most Macs sold since 2020 are Apple silicon.
    }
    return null;
  }

  function assetFor(release, key) {
    const a = release.assets || [];
    if (key === 'win') return a.find((x) => /\.exe$/i.test(x.name));
    return a.find((x) => x.name.endsWith(`-${key}.dmg`));
  }

  function fillDownloads(release) {
    const v = version(release);
    const beta = release.prerelease;
    if (!$('#dl-grid')) return;
    $('#hero-version').textContent = `Version ${v}`;
    if (onPhone) $('#dl-sub').textContent = `Version ${v}, for Mac and Windows. Email yourself the link, or copy it, and open it there.`;
    else $('#dl-sub').innerHTML = `Version <b>${esc(v)}</b>, released ${esc(date(release.published_at))}. ` +
      `<a href="${esc(release.html_url)}" rel="noopener">All files and checksums</a>`;

    for (const el of $$('.dl[data-asset]')) {
      const asset = assetFor(release, el.dataset.asset);
      if (!asset) continue;
      el.href = asset.browser_download_url;
      const file = $('.file', el);
      file.textContent = `${asset.name.split('.').pop()} · ${mb(asset.size)}`;
      file.title = asset.name;
      file.classList.add('size');
    }

    const os = detectOS();
    if (!os) return;
    const mine = $(`.dl[data-asset="${os}"]`);
    if (mine) mine.classList.add('mine');
    const asset = assetFor(release, os);
    const hero = $('[data-dl="auto"]');
    if (asset && hero) {
      hero.href = asset.browser_download_url;
      hero.textContent = os === 'win' ? 'Download for Windows' : 'Download for Mac';
      $('#hero-fine').textContent = os === 'win'
        ? `Wharf ${v} for Windows 10 and 11 · ${mb(asset.size)}${beta ? ' · Free to back up' : ''}`
        : `Wharf ${v} for Apple silicon Macs · ${mb(asset.size)} · Intel Mac? See all downloads below`;
    }
  }

  function fillNotes(releases) {
    const box = $('#notes');
    if (!box) return;
    const shown = releases.slice(0, 3);
    box.innerHTML = shown.map((r, i) => `
      <details class="note"${i ? '' : ' open'}>
        <summary class="note-head">
          <b>${esc(version(r))}</b>
          <span class="tag${r.prerelease ? '' : ' stable'}">${r.prerelease ? 'Beta' : 'Stable'}</span>
          <time datetime="${esc(r.published_at)}">${esc(date(r.published_at))}</time>
        </summary>
        ${md(notesOnly(r.body)) || '<p class="muted">No notes for this release.</p>'}
      </details>`).join('') +
      `<p class="more"><a class="btn ghost small" href="${RELEASES}" rel="noopener">All releases on GitHub</a></p>`;
  }

  function offline() {
    if (!$('#notes')) return;
    $('#notes').innerHTML = `<p class="muted">Couldn't reach GitHub just now. <a href="${RELEASES}" rel="noopener">See the patch notes on GitHub</a>.</p>`;
  }

  // Live from GitHub's API; if that fails (it allows 60 requests an hour per visitor), use the copy
  // of the release list saved into the site each time it is deployed (see .github/workflows/pages.yml).
  const getJSON = (url) => fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${url} said ${r.status}`))));

  // Only the pages that show downloads or patch notes ask GitHub for them.
  if ($('#dl-grid') || $('#notes')) getJSON(`https://api.github.com/repos/${REPO}/releases?per_page=10`)
    .catch(() => getJSON('releases.json'))
    .then((list) => {
      const releases = list.filter((r) => !r.draft);
      if (!releases.length) { if ($('#notes')) $('#notes').innerHTML = '<p class="muted">No releases yet.</p>'; return; }
      // Newest stable if there is one, otherwise the newest beta.
      fillDownloads(releases.find((r) => !r.prerelease) || releases[0]);
      fillNotes(releases);
    })
    .catch(offline);

  // Phones and tablets can't run Wharf, so they get the link to take to a computer: a ready-written email
  // from their own mail app (nothing is collected here), or a copy to paste anywhere.
  if (onPhone) {
    const LINK = 'https://wharf.video/#download';
    const EMAIL = `mailto:?subject=${encodeURIComponent('Wharf for my computer')}&body=${encodeURIComponent(`Open this on your Mac or PC to download Wharf:\r\n${LINK}`)}`;
    $('.nav .btn').textContent = 'Get Wharf';
    for (const el of $$('[data-phone]')) el.hidden = false;
    for (const el of $$('[data-computer]')) el.hidden = true;
    for (const a of $$('[data-email]')) a.href = EMAIL;
    for (const button of $$('[data-copy]')) button.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(LINK); button.textContent = 'Link copied'; }
      catch { button.textContent = 'Type wharf.video instead'; }
      setTimeout(() => { button.textContent = 'Copy the link'; }, 4000);
    });
    if ($('#hero-fine')) $('#hero-fine').textContent = 'Wharf runs on Mac and Windows. Free to back up, no code needed.';
  }

  // Home page: how it works, one tab at a time. A link to a part (#folders, #resolve…) opens its tab.
  const tabBar = $('.tabs');
  if (tabBar) {
    const tabs = $$('[role=tab]', tabBar);
    const panels = tabs.map((t) => document.getElementById(t.dataset.tab));
    const pick = (id) => tabs.forEach((t, i) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    tabs.forEach((t, i) => { t.id = `tab-${t.dataset.tab}`; panels[i].setAttribute('role', 'tabpanel'); panels[i].setAttribute('aria-labelledby', t.id); });
    tabBar.hidden = false;
    tabBar.parentElement.classList.add('tabbed');
    tabBar.addEventListener('click', (e) => { const t = e.target.closest('[role=tab]'); if (t) pick(t.dataset.tab); });
    tabBar.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      const t = tabs[(to + tabs.length) % tabs.length];
      pick(t.dataset.tab); t.focus();
    });
    const fromLink = (hash) => {
      const id = hash.slice(1);
      if (!tabs.some((t) => t.dataset.tab === id)) return false;
      pick(id);
      $('#how-it-works').scrollIntoView();
      return true;
    };
    pick(tabs[0].dataset.tab);
    fromLink(location.hash);
    window.addEventListener('hashchange', () => fromLink(location.hash));
    document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && fromLink(a.hash)) { e.preventDefault(); history.replaceState(null, '', a.hash); } });
  }

  // The phone menu: close it after a choice, a tap outside, or Escape.
  const menu = $('.menu');
  if (menu) {
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  }

  // "Ask to try Creator or Professional": sends the request to the licence server, where it waits for the owner.
  // text/plain keeps it a simple request (no preflight); the server reads JSON either way.
  const SIGNUP = 'https://wharf-licences.wharfapp.workers.dev/v1/signup';
  const form = $('#beta-form');
  if (form) {
    const shown = Date.now();
    const status = $('#beta-status');
    const say = (text, cls = '') => { status.textContent = text; status.className = `form-note ${cls}`; };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = form.elements;
      const name = f.name.value.trim();
      const email = f.email.value.trim();
      if (!name) { say('Please give your name.', 'err'); f.name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("That email address doesn't look right.", 'err'); f.email.focus(); return; }
      const button = form.querySelector('button[type=submit]');
      button.disabled = true; say('Sending…');
      try {
        const res = await fetch(SIGNUP, {
          method: 'POST',
          headers: { 'content-type': 'text/plain;charset=UTF-8' },
          body: JSON.stringify({ name, email, shoots: f.shoots.value.trim(), website: f.website.value, elapsed: Date.now() - shown }),
        });
        const body = await res.json().catch(() => null);
        if (!res.ok) throw new Error(body?.error?.message || 'Something went wrong. Please try again, or email support@wharf.video.');
        form.reset();
        say("Thanks, your request is in. If you get a code, it comes by email. You can already back up for free: no code needed.", 'ok');
      } catch (err) {
        say(err instanceof TypeError ? "Couldn't send. Check your connection and try again, or email support@wharf.video." : err.message, 'err');
      } finally { button.disabled = false; }
    });
  }

  // The email list (Kit). Nothing goes to Kit until someone presses the button. Without scripts the form posts to Kit's own page.
  const news = $('.news-form');
  if (news) {
    const status = $('.form-note', news);
    const say = (text, cls = '') => { status.textContent = text; status.className = `form-note ${cls}`; };
    const FAILED = "That didn't go through. Please try again, or email support@wharf.video.";
    news.noValidate = true; // our own messages instead of the browser's
    news.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = news.elements.email_address;
      input.value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) { say("That email address doesn't look right.", 'err'); input.focus(); return; }
      const button = $('button', news);
      button.disabled = true; say('Sending…');
      try {
        const res = await fetch(news.action, { method: 'POST', body: new FormData(news), headers: { accept: 'application/json' }, credentials: 'omit' });
        const body = await res.json().catch(() => null);
        if (body?.status === 'success') { news.reset(); say('Nearly there. Check your inbox and press the button in our email to confirm.', 'ok'); return; }
        // Kit sometimes wants to check that it's a person, on its own page.
        if (body?.status === 'quarantined' && /^https:\/\/([\w-]+\.)*(kit|convertkit)\.com\//.test(body.url || '')) {
          say('One more step: ');
          const a = document.createElement('a');
          a.href = body.url; a.rel = 'noopener'; a.textContent = "show Kit you're not a robot";
          status.append(a, '.');
          return;
        }
        say(body?.errors?.fields?.includes('email_address') ? "That email address doesn't look right." : FAILED, 'err');
      } catch { say("Couldn't send. Check your connection and try again, or email support@wharf.video.", 'err'); }
      finally { button.disabled = false; }
    });
  }
})();
