(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function reactClick(el) {
    const key = Object.keys(el).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance'));
    if (!key) return false;
    let node = el[key];
    while (node) {
      const p = node.memoizedProps;
      if (p && p.onClick) {
        p.onClick({ type: 'click', preventDefault: () => {}, stopPropagation: () => {}, target: el, currentTarget: el });
        return true;
      }
      node = node.return;
    }
    return false;
  }

  async function waitForEl(selector, timeout = 8000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const el = selector();
      if (el) return el;
      await sleep(300);
    }
    return null;
  }

  let deleted = 0;

  while (true) {
    // Wait up to 8s for the more-options button to appear
    const btn = await waitForEl(() => document.querySelector('div.css-1c68mv7 > button.css-1xmrn17'));
    if (!btn) { console.log(`No more videos found. Done! Deleted ${deleted} total.`); break; }

    reactClick(btn);

    // Wait up to 5s for Delete to appear in menu
    const deleteEl = await waitForEl(() =>
      [...document.querySelectorAll('span.TUXText')].find(el => el.textContent.trim() === 'Delete')
    , 5000);
    if (!deleteEl) {
      console.error('Delete not in menu, retrying...');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await sleep(1000);
      continue;
    }

    deleteEl.click();

    // Wait up to 5s for confirm button
    const confirmBtn = await waitForEl(() => document.querySelector('#tux-portal-container button'), 5000);
    if (!confirmBtn) {
      console.error('No confirm button, retrying...');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await sleep(1000);
      continue;
    }

    confirmBtn.click();
    deleted++;
    console.log(`Deleted #${deleted}`);
    await sleep(2000);
  }
})();
