// Configurarea Metro (programul care împachetează codul aplicației).
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Aplicația folosește aceleași fișiere audio și coperți ca site-ul, din
// ../site/public/eldad-kids, ca să nu le copiem de două ori. Când vom avea CMS,
// ele vor veni de pe internet și această linie nu va mai fi necesară.
config.watchFolders = [path.resolve(__dirname, "../site/public/eldad-kids")];
// Fișierele din afara folderului mobile/ își caută dependențele tot aici.
config.resolver.nodeModulesPaths = [path.resolve(__dirname, "node_modules")];

module.exports = config;
