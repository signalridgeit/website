(() => {
  if (location.hostname !== 'signalridgeit.com') return;
  const id = 'G-F0L876Y2VN';
  const key = 'sr-analytics-v1';
  const panel = document.getElementById('analytics-choice');
  const options = document.getElementById('analytics-options');
  const settings = options.querySelector('button');
  const decline = panel.querySelector('[data-choice="no"]');
  let loaded = false;
  function apply(choice) {
    const allow = choice === 'yes';
    window['ga-disable-' + id] = !allow;
    if (!allow) {
      for (const name of ['_ga', '_ga_F0L876Y2VN']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=signalridgeit.com; Secure';
      }
      return;
    }
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      cookie_domain: 'signalridgeit.com',
      cookie_flags: 'SameSite=Lax;Secure'
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  options.hidden = false;
  panel.hidden = choice === 'yes' || choice === 'no';
  if (choice === 'yes') apply(choice);
  let openedFromFooter = false;
  settings.onclick = () => { openedFromFooter = true; panel.hidden = false; decline.focus(); };
  function close() {
    panel.hidden = true;
    if (openedFromFooter) settings.focus();
    openedFromFooter = false;
  }
  panel.addEventListener('click', event => {
    const value = event.target.dataset.choice;
    if (!value) return;
    try { localStorage.setItem(key, value); } catch {}
    apply(value);
    close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) close();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      apply(event.newValue);
      panel.hidden = !!event.newValue;
    }
  });
})();
