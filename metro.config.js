const { getDefaultConfig } = require("@react-native/metro-config");

/**
 * Extinde configurația implicită pentru a se potrivi cu structura proiectului tău.
 * Poți adăuga aici setări custom, cum ar fi alias-uri, suport SVG, etc.
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = (async () => {
  const defaultConfig = await getDefaultConfig();

  return {
    // Configurațiile standard ale lui Metro
    resolver: {
      ...defaultConfig.resolver,
    },
    transformer: {
      ...defaultConfig.transformer,
      // De obicei, aici se adaugă suport pentru SVG sau alte pre-procesoare
    },
    // Adaugă alte proprietăți, dacă este necesar
  };
})();

module.exports = config;
