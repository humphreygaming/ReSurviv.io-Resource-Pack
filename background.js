const audioMap = {
  'https://resurviv.biz/audio/ambient/menu_music_01.mp3': 'audio/ambient/menu_music_01.mp3',
};

let isEnabled = true;
let debugFlags = {
  showReplacementEvents: false
};

async function loadSettings() {
  const result = await browser.storage.local.get(['enabled', 'showReplacementEvents']);
  isEnabled = result.enabled !== false;
  debugFlags.showReplacementEvents = result.showReplacementEvents === true;
  
  console.log('Extension loaded. Enabled Status:', isEnabled);
}

loadSettings();

function listener(details) {
  if (!isEnabled) {
    return;
  }

  const url = details.url;
  
  // Check if this URL is in our map
  if (audioMap[url]) {
    const localPath = browser.runtime.getURL(audioMap[url]);
    if (debugFlags.showReplacementEvents) {
      console.log('Replacing from:', url, 'to:', localPath);
    }
    return { redirectUrl: localPath };
  }
}

browser.webRequest.onBeforeRequest.addListener(
  listener,
  { urls: ['*://resurviv.biz/*'] },
  ['blocking']
);

console.log('WebRequest listener registered!');

browser.storage.onChanged.addListener((changes, area) => {
  if (area === 'local') {
    if (changes.enabled) {
      isEnabled = changes.enabled.newValue !== false;
      console.log('Extension isEnabled state changed to:', isEnabled);
    }
    if (changes.showReplacementEvents) {
      debugFlags.showReplacementEvents = changes.showReplacementEvents.newValue === true;
    }
  }
});
