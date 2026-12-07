/*
 * Single source of truth for store links.
 * /get, /ios and /android all read from this file. Update links here only.
 *
 * Leave unavailable listings null so visitors see a coming-soon state.
 */
var STORE_LINKS = {
  // The App Store listing does not exist yet. Leave this null so every App
  // Store button and the /ios page show a "Coming soon" state instead of a
  // dummy link (see assets/store-buttons.js). Replace with the real App
  // Store URL (e.g. https://apps.apple.com/app/idXXXXXXXXXX) once App Store
  // Connect assigns the app its ID.
  ios: null,
  android: null
};
