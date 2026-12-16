// Udfylder latitude/longitude i app/data/quizzes.json for quizzer, der mangler koordinater.
// Kør fra repo-roden:  node factory/scripts/geocode-quizzes.js
// Bruger OpenStreetMaps gratis opslag (Nominatim). Deres regler kræver højst ét opslag pr. sekund
// og en User-Agent, der navngiver programmet. Adresserne er offentlige baradresser.
// Mangler adressen, søges der på stedets navn i København. Tjek altid de fundne steder i outputtet.
// Filen ændres kun i de to koordinatlinjer, så formateringen bevares.

const fs = require('fs');
const path = require('path');

const QUIZZES_FILE = path.join(__dirname, '..', '..', 'app', 'data', 'quizzes.json');
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const USER_AGENT = 'pubquiz-factory-geocoder/1.0';
const MILLISECONDS_BETWEEN_LOOKUPS = 1100;
const COORDINATE_DECIMALS = 6;

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function buildSearchText(quiz) {
  return quiz.address ?? `${quiz.venue}, København`;
}

async function lookUpCoordinates(searchText) {
  const url = `${NOMINATIM_URL}?format=json&limit=1&countrycodes=dk&q=${encodeURIComponent(searchText)}`;
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!response.ok) {
    throw new Error(`Opslaget fejlede med HTTP ${response.status}`);
  }
  const results = await response.json();
  if (results.length === 0) {
    return null;
  }
  return {
    latitude: Number(Number(results[0].lat).toFixed(COORDINATE_DECIMALS)),
    longitude: Number(Number(results[0].lon).toFixed(COORDINATE_DECIMALS)),
    foundPlace: results[0].display_name,
  };
}

// Erstatter kun "latitude": null og "longitude": null inde i den quiz, der har det givne id.
function writeCoordinates(fileText, quizId, coordinates) {
  const quizStart = fileText.indexOf(`"id": "${quizId}"`);
  const quizEnd = fileText.indexOf('}', quizStart);
  const quizText = fileText.slice(quizStart, quizEnd)
    .replace('"latitude": null', `"latitude": ${coordinates.latitude}`)
    .replace('"longitude": null', `"longitude": ${coordinates.longitude}`);
  return fileText.slice(0, quizStart) + quizText + fileText.slice(quizEnd);
}

async function main() {
  let fileText = fs.readFileSync(QUIZZES_FILE, 'utf8');
  const quizzes = JSON.parse(fileText);
  const missing = quizzes.filter((quiz) => quiz.latitude === null || quiz.longitude === null);
  const notFound = [];

  for (const quiz of missing) {
    const searchText = buildSearchText(quiz);
    const coordinates = await lookUpCoordinates(searchText);
    if (coordinates) {
      fileText = writeCoordinates(fileText, quiz.id, coordinates);
      console.log(`✓ ${quiz.id} (søgte: ${searchText})\n    fandt: ${coordinates.foundPlace}`);
    } else {
      notFound.push(quiz.id);
      console.log(`✗ ${quiz.id}: intet fundet for "${searchText}"`);
    }
    await wait(MILLISECONDS_BETWEEN_LOOKUPS);
  }

  fs.writeFileSync(QUIZZES_FILE, fileText);
  console.log(`\n${missing.length - notFound.length} af ${missing.length} quizzer fik koordinater.`);
  if (notFound.length > 0) {
    console.log(`Tilføj adressen i hånden for: ${notFound.join(', ')}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
