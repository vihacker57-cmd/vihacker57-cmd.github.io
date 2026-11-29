// Starts the offline copy, and asks the browser not to clear this site's data when space gets low.
if (location.protocol === 'https:' || location.hostname === 'localhost') {
  addEventListener('load', () => {
    navigator.serviceWorker?.register('/sw.js').catch(() => {});
    navigator.storage?.persist?.().catch(() => {});
  });
}
