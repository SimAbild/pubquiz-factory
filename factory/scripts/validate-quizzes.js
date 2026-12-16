// Validerer app/data/quizzes.json mod datamodellen (guidens 6.6).
// Kør fra repo-roden:  node factory/scripts/validate-quizzes.js
// Alle fejl samles og vises til sidst. Exit-kode 1 ved fejl, så GitHub Actions kan se, at tjekket fejlede.

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'app', 'data');

const REQUIRED_FIELDS = [
  'id', 'name', 'venue', 'address', 'latitude', 'longitude', 'days', 'startTime', 'endTime',
  'priceDkk', 'priceNote', 'deal', 'prize', 'signUpType', 'signUpUrl', 'quizUrl', 'tags',
];
const TEXT_OR_NULL_FIELDS = ['venue', 'address', 'priceNote', 'deal', 'prize', 'signUpUrl', 'quizUrl'];
const NUMBER_OR_NULL_FIELDS = ['latitude', 'longitude', 'priceDkk'];
const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SIGN_UP_TYPES = ['online', 'door', 'drop-in', 'email', 'sms', 'instagram', 'facebook', 'tickets', 'none', 'unknown'];
const ID_FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TIME_FORMAT = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

function readJson(fileName) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, fileName), 'utf8'));
}

function label(quiz, index) {
  return quiz.id || `quiz nr. ${index + 1}`;
}

function checkRequiredFields(quiz, name) {
  const missing = REQUIRED_FIELDS.filter((field) => !(field in quiz));
  const unknown = Object.keys(quiz).filter((field) => !REQUIRED_FIELDS.includes(field));
  return [
    ...missing.map((field) => `${name}: feltet '${field}' mangler`),
    ...unknown.map((field) => `${name}: feltet '${field}' findes ikke i datamodellen`),
  ];
}

function checkTypes(quiz, name) {
  const errors = [];
  if (typeof quiz.name !== 'string' || quiz.name.trim() === '') errors.push(`${name}: 'name' skal være en tekst`);
  // Manglende felter er allerede meldt af checkRequiredFields
  for (const field of TEXT_OR_NULL_FIELDS.filter((textField) => textField in quiz)) {
    if (quiz[field] !== null && typeof quiz[field] !== 'string') errors.push(`${name}: '${field}' skal være tekst eller null`);
    if (typeof quiz[field] === 'string' && /^unknown$/i.test(quiz[field].trim())) {
      errors.push(`${name}: '${field}' er "${quiz[field]}" — brug null, når noget er ukendt`);
    }
  }
  for (const field of NUMBER_OR_NULL_FIELDS.filter((numberField) => numberField in quiz)) {
    if (quiz[field] !== null && typeof quiz[field] !== 'number') errors.push(`${name}: '${field}' skal være et tal eller null`);
  }
  if (!Array.isArray(quiz.tags)) errors.push(`${name}: 'tags' skal være en liste`);
  return errors;
}

function checkIdFormat(quiz, name) {
  return ID_FORMAT.test(quiz.id ?? '') ? [] : [`${name}: id '${quiz.id}' skal være små bogstaver og bindestreger`];
}

function checkUniqueIds(quizzes) {
  const seen = new Set();
  const errors = [];
  for (const quiz of quizzes) {
    if (seen.has(quiz.id)) errors.push(`${quiz.id}: id'et findes flere gange`);
    seen.add(quiz.id);
  }
  return errors;
}

function checkDays(quiz, name) {
  if (!Array.isArray(quiz.days) || quiz.days.length === 0) return [`${name}: 'days' skal være en liste med mindst én ugedag`];
  return quiz.days
    .filter((day) => !WEEK_DAYS.includes(day))
    .map((day) => `${name}: '${day}' er ikke en ugedag (brug fx "Tuesday")`);
}

function checkTimes(quiz, name) {
  return ['startTime', 'endTime']
    .filter((field) => quiz[field] !== null && !TIME_FORMAT.test(quiz[field]))
    .map((field) => `${name}: '${field}' er "${quiz[field]}" — skal være "HH:MM" eller null`);
}

function checkSignUpType(quiz, name) {
  return SIGN_UP_TYPES.includes(quiz.signUpType)
    ? []
    : [`${name}: signUpType '${quiz.signUpType}' er ikke en af: ${SIGN_UP_TYPES.join(', ')}`];
}

function checkTagsExist(quiz, name, tagNames) {
  if (!Array.isArray(quiz.tags)) return [];
  return quiz.tags
    .filter((tag) => !tagNames.includes(tag))
    .map((tag) => `${name}: tag '${tag}' findes ikke i tags.json`);
}

function validate() {
  let quizzes;
  let tags;
  try {
    quizzes = readJson('quizzes.json');
    tags = readJson('tags.json');
  } catch (error) {
    return [`Kunne ikke læse data som JSON: ${error.message}`];
  }
  if (!Array.isArray(quizzes)) return ['quizzes.json skal være en liste'];

  const tagNames = tags.map((tag) => tag.name);
  const errors = checkUniqueIds(quizzes);
  quizzes.forEach((quiz, index) => {
    const name = label(quiz, index);
    errors.push(
      ...checkRequiredFields(quiz, name),
      ...checkTypes(quiz, name),
      ...checkIdFormat(quiz, name),
      ...checkDays(quiz, name),
      ...checkTimes(quiz, name),
      ...checkSignUpType(quiz, name),
      ...checkTagsExist(quiz, name, tagNames),
    );
  });
  return errors;
}

const IN_GITHUB_ACTIONS = process.env.GITHUB_ACTIONS === 'true';

const errors = validate();
if (errors.length > 0) {
  console.error(`Valideringen fejlede (${errors.length} fejl):`);
  errors.forEach((error) => console.error(`  - ${error}`));
  // I GitHub Actions bliver hver fejl også en annotation, der vises direkte på PR'en
  if (IN_GITHUB_ACTIONS) errors.forEach((error) => console.log(`::error file=app/data/quizzes.json::${error}`));
  process.exit(1);
}
console.log('Valideringen bestod: quizzes.json og tags.json er gyldige.');
