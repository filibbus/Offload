// Wharf website (was Offload): fills the download buttons and patch notes from GitHub Releases.
// If GitHub can't be reached (or the hourly API limit is hit), every button still links to the Releases page.
(() => {
  const REPO = 'filibbus/Offload';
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

  const mb = (bytes) => `${Math.round(bytes / 1048576)} MB`;
  const date = (iso) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  // v0.2.0-beta.1 → "0.2.0 beta 1"
  const version = (r) => r.tag_name.replace(/^v/, '').replace(/-([a-z]+)\.?(\d*)$/i, (_, w, n) => ` ${w}${n ? ` ${n}` : ''}`);
  // The release text ends with download links and a bug link for GitHub's page; the site has its own.
  const notesOnly = (body) => String(body || '').split(/\n-{3,}\s*\n/)[0];

  function detectOS() {
    const ua = navigator.userAgent;
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/Win/i.test(plat) || /Windows/i.test(ua)) return 'win';
    if (/Mac/i.test(plat) || /Mac OS X/i.test(ua)) {
      if (/iPhone|iPad/.test(ua) || navigator.maxTouchPoints > 1) return null; // iPad says "Mac" too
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
    $('#hero-version').textContent = `Version ${v}`;
    $('#dl-sub').innerHTML = `Version <b>${esc(v)}</b>, released ${esc(date(release.published_at))}. ` +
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
    const shown = releases.slice(0, 3);
    box.innerHTML = shown.map((r) => `
      <article class="note">
        <div class="note-head">
          <b>${esc(version(r))}</b>
          <span class="tag${r.prerelease ? '' : ' stable'}">${r.prerelease ? 'Beta' : 'Stable'}</span>
          <time datetime="${esc(r.published_at)}">${esc(date(r.published_at))}</time>
        </div>
        ${md(notesOnly(r.body)) || '<p class="muted">No notes for this release.</p>'}
      </article>`).join('') +
      `<p class="more"><a class="btn ghost small" href="${RELEASES}" rel="noopener">All releases on GitHub</a></p>`;
  }

  function offline() {
    $('#notes').innerHTML = `<p class="muted">Couldn't reach GitHub just now. <a href="${RELEASES}" rel="noopener">See the patch notes on GitHub</a>.</p>`;
  }

  // Live from GitHub's API; if that fails (it allows 60 requests an hour per visitor), use the copy
  // of the release list saved into the site each time it is deployed (see .github/workflows/pages.yml).
  const getJSON = (url) => fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${url} said ${r.status}`))));

  getJSON(`https://api.github.com/repos/${REPO}/releases?per_page=10`)
    .catch(() => getJSON('releases.json'))
    .then((list) => {
      const releases = list.filter((r) => !r.draft);
      if (!releases.length) { $('#notes').innerHTML = '<p class="muted">No releases yet.</p>'; return; }
      // Newest stable if there is one, otherwise the newest beta.
      fillDownloads(releases.find((r) => !r.prerelease) || releases[0]);
      fillNotes(releases);
    })
    .catch(offline);

  // "Get a free Pro beta code": sends the request to the licence server, where it waits for the owner.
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
        say("Thanks, your request is in. You'll get an email with your code, usually within a couple of days (check spam if it hasn't arrived). Backing up is free in the meantime.", 'ok');
      } catch (err) {
        say(err instanceof TypeError ? "Couldn't send. Check your connection and try again, or email support@wharf.video." : err.message, 'err');
      } finally { button.disabled = false; }
    });
  }
})();
