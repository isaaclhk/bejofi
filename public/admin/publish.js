// The admin's "Publish changes" button. Sveltia CMS has one of its own, but it switches itself
// off once the preview site has built, taking that for the live site, so this replaces it.
// It asks GitHub to run the `publish` job in .github/workflows/site.yml, as whoever is signed in.
(() => {
  const api = 'https://api.github.com/repos/isaaclhk/bejofi';
  const liveSite = 'https://bejofi.pages.dev';
  const giveUpAfter = 5 * 60 * 1000;

  const token = () => {
    try {
      return JSON.parse(localStorage.getItem('sveltia-cms.user'))?.token;
    } catch {
      return undefined;
    }
  };

  const github = async (path, body) => {
    const res = await fetch(api + path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${token()}`, Accept: 'application/vnd.github+json' },
      body: body && JSON.stringify(body),
      cache: 'no-store',
    });
    if (!res.ok) throw Object.assign(new Error(`GitHub answered ${res.status}`), { status: res.status });
    return res.status === 204 ? undefined : res.json();
  };

  // How many saves `ref` has that the live site doesn't.
  const waiting = async (ref) => (await github(`/compare/main...${ref}`)).ahead_by;
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));

  const box = document.createElement('div');
  box.id = 'publish';
  box.hidden = true;
  box.innerHTML = '<p role="status" hidden></p><button type="button">Publish changes</button>';
  const [message, button] = box.children;
  const say = (text) => {
    message.textContent = text;
    message.hidden = !text;
  };

  // Tapping a message puts it away, as it can cover part of a list.
  message.addEventListener('click', () => say(''));

  const publish = async () => {
    say('Checking…');
    const { sha } = await github('/commits/preview');
    if (!(await waiting(sha))) return say('Everything you’ve saved is already live.');
    if (!confirm('Put everything saved so far, by all the makers, on the live site?')) return say('');

    await github('/dispatches', { event_type: 'sveltia-cms-publish' });
    say('Publishing… this takes about a minute. You can keep working.');
    const started = Date.now();
    while (Date.now() - started < giveUpAfter) {
      await pause(5000);
      // A dropped connection shouldn't stop us watching.
      const left = await waiting(sha).catch(() => 1);
      if (!left) return say(`Published! ${liveSite} will show it in a minute or two.`);
    }
    say('This hasn’t gone live. Something may be wrong with a saved change; GitHub will have emailed you.');
  };

  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await publish();
    } catch (error) {
      console.error(error);
      say(
        error.status === 401
          ? 'Your sign-in has run out. Refresh this page, then try again.'
          : 'Couldn’t publish. Check your internet connection and try again.',
      );
    }
    button.disabled = false;
  });

  document.body.append(box);
  // Only for people who are signed in, and not while a form is open: it would cover the fields,
  // and anything not saved yet wouldn't be published.
  const editing = () => /\/(new|entries)(\/|\?|$)/.test(location.hash);
  // On phones the button sits in the top bar, which the search page and an open photo need
  // for their own controls.
  const phone = matchMedia('(width < 768px)');
  const barInUse = () => phone.matches && /^#\/(search|assets\/.+\.\w+(\?|$))/.test(location.hash);
  const toggle = () => (box.hidden = !token() || editing() || barInUse());
  toggle();
  setInterval(toggle, 1000);
  addEventListener('hashchange', toggle);
})();
