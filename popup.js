document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggle');
  const openOptions = document.getElementById('open-options');

  // Load initial state
  chrome.storage.local.get(['enabled'], (result) => {
    toggle.checked = result.enabled !== false; // Default to true if undefined
  });

  // Save state on change
  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ enabled: enabled });
  });

  // Open options page
  openOptions.addEventListener('click', (e) => {
    e.preventDefault();
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL('options.html'));
    }
  });

  // Toggle on title click
  const appTitle = document.getElementById('app-title');
  if (appTitle) {
    appTitle.addEventListener('click', () => {
      toggle.checked = !toggle.checked;
      // Trigger change event manually
      toggle.dispatchEvent(new Event('change'));
    });
  }
});
