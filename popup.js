const enableToggle = document.getElementById('enableToggle');
const showReplacementEvents = document.getElementById('showReplacementEvents');

async function loadSettings() {
  const result = await browser.storage.local.get([
    'enabled',
    'showReplacementEvents'
  ]);
  
  enableToggle.checked = result.enabled !== false;
  showReplacementEvents.checked = result.showReplacementEvents === true;
}

async function saveSetting(key, value) {
  await browser.storage.local.set({ [key]: value });
}

async function reloadActiveTab() {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  if (tabs[0]) {
    browser.tabs.reload(tabs[0].id);
  }
}

enableToggle.addEventListener('change', async () => {
  await saveSetting('enabled', enableToggle.checked);
  await reloadActiveTab();
});

showReplacementEvents.addEventListener('change', async () => {
  await saveSetting('showReplacementEvents', showReplacementEvents.checked);
});

loadSettings();
