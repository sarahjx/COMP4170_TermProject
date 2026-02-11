const axios = require('axios');

const GOOGLE_FONTS_JSON_URL =
  'https://raw.githubusercontent.com/asadkn/selfhost-google-fonts/master/inc/data/google-fonts-src.json';

/**
 * Fetch font list from public Google Fonts JSON (no API key).
 * @returns {Promise<Array<{ family: string }>>}
 */
async function fetchFontList() {
  const { data } = await axios.get(GOOGLE_FONTS_JSON_URL, { timeout: 15000 });
  const families = Object.keys(data.fonts || {});
  return families.map((family) => ({ family }));
}

module.exports = { fetchFontList };
