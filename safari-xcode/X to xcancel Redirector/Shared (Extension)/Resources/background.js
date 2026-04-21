const extensionApi = globalThis.browser || globalThis.chrome;

extensionApi.webNavigation.onBeforeNavigate.addListener(
  (details) => {
    if (details.frameId !== 0) return; // Only redirect main frame

    const url = new URL(details.url);

    // Check if it's x.com or twitter.com
    if (
      url.hostname === "x.com" ||
      url.hostname === "www.x.com" ||
      url.hostname === "twitter.com" ||
      url.hostname === "www.twitter.com"
    ) {
      // Build the xcancel URL
      const xcancelUrl =
        "https://xcancel.com" + url.pathname + url.search + url.hash;

      // Redirect to xcancel
      extensionApi.tabs.update(details.tabId, { url: xcancelUrl });
    }
  },
  {
    url: [
      { hostEquals: "x.com" },
      { hostEquals: "www.x.com" },
      { hostEquals: "twitter.com" },
      { hostEquals: "www.twitter.com" },
    ],
  }
);
