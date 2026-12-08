// The running version for the foot of the menu (skill web-app in
// shelly-fundamentals): the release from /api/health, and a hard reload, which
// an app opened from the home screen has no gesture for.

/** "Versie 1.2.0", or "Versie onbekend" while /api/health gives none. */
export const versionLabel = (version: string | null | undefined): string =>
  version?.trim() ? `Versie ${version.trim()}` : "Versie onbekend";

/** Empties the browser caches and loads the app afresh; sign-in and settings stay. */
export const reloadApp = async () => {
  try {
    if ("caches" in window) {
      for (const key of await caches.keys()) await caches.delete(key);
    }
  } finally {
    window.location.reload();
  }
};
