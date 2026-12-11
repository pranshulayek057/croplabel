(() => {
  const root = document.documentElement;
  const get = () => { try { return localStorage.getItem('cv-theme'); } catch (e) { return null; } };
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'btn';
  const paint = dark => { root.classList.toggle('cv-dark', dark); b.textContent = dark ? '☀️' : '🌙'; b.title = dark ? 'Light mode' : 'Dark mode'; };
  paint(get() === 'dark');
  b.onclick = () => {
    const dark = !root.classList.contains('cv-dark');
    paint(dark);
    try { localStorage.setItem('cv-theme', dark ? 'dark' : 'light'); } catch (e) {}
  };
  document.querySelector('.top-r').appendChild(b);

  async function intake() {
    if (!new URLSearchParams(location.search).has('shared')) return;
    history.replaceState(null, '', location.pathname);
    const box = await caches.open('share-inbox');
    const files = [];
    for (const k of await box.keys()) {
      const r = await box.match(k);
      files.push(new File([await r.blob()], decodeURIComponent(r.headers.get('X-Name')), {type: 'application/pdf'}));
    }
    await caches.delete('share-inbox');
    if (!files.length) return;
    const crop = confirm('PDF received.\nOK = Crop labels\nCancel = Audit & scan');
    const dt = new DataTransfer();
    files.forEach(f => dt.items.add(f));
    const input = document.querySelector(crop ? '#fileInput' : '#auFile');
    location.hash = crop ? '#tool' : '#audit';
    input.files = dt.files;
    input.dispatchEvent(new Event('change', {bubbles: true}));
  }
  window.addEventListener('load', () => intake().catch(console.warn));
})();
