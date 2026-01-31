// GitHub repository configuration
const GITHUB_USER = 'humphreygaming';
const GITHUB_REPO = 'ReSurviv.io-Resource-Pack';
const GITHUB_BRANCH = 'master';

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

function getGitHubUrl(path) {
  return `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_REPO}/${GITHUB_BRANCH}/${path}`;
}

function listener(details) {
  if (!isEnabled) {
    return;
  }

  const url = details.url;
  
  // Check if this URL is in our map
  if (audioMap[url]) {
    const githubUrl = getGitHubUrl(audioMap[url]);
    if (debugFlags.showReplacementEvents) {
      console.log('Replacing from:', url, 'to:', githubUrl);
    }
    return { redirectUrl: githubUrl };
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
