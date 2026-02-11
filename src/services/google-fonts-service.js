const axios = require('axios');

const GOOGLE_FONTS_API_URL = 'https://www.googleapis.com/webfonts/v1/webfonts';

/**
 * Fetch font list from the official Google Fonts Web API.
 * Requires GOOGLE_FONTS_API_KEY to be set in the environment.
 *
 * @returns {Promise<Array<{ family: string }>>}
 */
async function fetchFontList() {
  const apiKey = process.env.GOOGLE_FONTS_API_KEY;

  if (!apiKey) {
    throw new Error(
      'Google Fonts API key is not configured. Set GOOGLE_FONTS_API_KEY in your environment.'
    );
  }

  const { data } = await axios.get(GOOGLE_FONTS_API_URL, {
    params: {
      key: apiKey,
      sort: 'popularity',
    },
    timeout: 15000,
  });

  const items = Array.isArray(data?.items) ? data.items : [];

  return items.map((font) => ({
    family: font.family,
  }));
}

module.exports = { fetchFontList };
