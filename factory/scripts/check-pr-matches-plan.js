// Tjekker, om agentens PR er præcis den plan, admin godkendte (F12).
// Kortet går altid til Your QA. Resultatet fortæller admin, om PR'en holder sig til planen.
//
// Brug: node factory/scripts/check-pr-matches-plan.js <plan-kommentar.md> <ændrede-filer.txt> <main-mappe> <pr-mappe>
// Mapperne indeholder quizzes.json og tags.json fra main og fra PR'en.
// Exit 0 = præcis planen, 1 = afviger (afvigelserne skrives ud, én pr. linje), 2 = kunne ikke tjekke.
const fs = require('fs');
const path = require('path');

const DATA_FILES = ['app/data/quizzes.json', 'app/data/tags.json'];
// Filer, hvor en ændring også giver labelen Flagged (projektkrav: tests og .github/)
const FLAG_PREFIXES = ['.github/', 'factory/', 'app/__tests__/', 'app/package.json'];

// Ens JSON uanset rækkefølgen af felterne
function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}
const isSame = (a, b) => canonical(a) === canonical(b);
const show = (value) => (value === undefined ? '(mangler)' : JSON.stringify(value));

// Planen står som JSON i den seneste <!-- refine-plan --> kommentar
function readPlan(commentText) {
  const match = commentText.match(/```json\s*\n([\s\S]*?)\n```/);
  if (!commentText.includes('<!-- refine-plan -->') || !match) throw new Error('Fandt ingen plan med JSON på issuet.');
  return JSON.parse(match[1]);
}

function checkUiChange(plan) {
  return plan.uiChange === 'no' ? [] : ['Planen har en UI-ændring — app-kode skal ses af admin.'];
}

function checkFiles(changedFiles, plan) {
  const allowed = plan.newTags.length > 0 ? DATA_FILES : [DATA_FILES[0]];
  return changedFiles
    .filter((file) => !allowed.includes(file))
    .map((file) => `PR'en ændrer \`${file}\`, som planen ikke nævner.`);
}

function checkQuizzes(baseQuizzes, prQuizzes, plan) {
  const errors = [];
  const planId = plan.quiz.id;
  const baseById = new Map(baseQuizzes.map((quiz) => [quiz.id, quiz]));
  const prById = new Map(prQuizzes.map((quiz) => [quiz.id, quiz]));

  // Planens quiz skal stå i PR'en med præcis planens værdier
  const built = prById.get(planId);
  if (!built) {
    errors.push(`Quizzen \`${planId}\` fra planen findes ikke i PR'en.`);
  } else {
    const fields = new Set([...Object.keys(plan.quiz), ...Object.keys(built)]);
    for (const field of fields) {
      if (!isSame(plan.quiz[field], built[field])) {
        errors.push(`\`${field}\`: planen siger ${show(plan.quiz[field])}, PR'en har ${show(built[field])}.`);
      }
    }
  }
  // Alle andre quizzer skal være uændrede, og ingen må komme til eller forsvinde
  for (const [id, quiz] of prById) {
    if (id === planId) continue;
    if (!baseById.has(id)) errors.push(`PR'en tilføjer quizzen \`${id}\`, som planen ikke nævner.`);
    else if (!isSame(baseById.get(id), quiz)) errors.push(`PR'en ændrer quizzen \`${id}\`, som planen ikke nævner.`);
  }
  for (const id of baseById.keys()) {
    if (id !== planId && !prById.has(id)) errors.push(`PR'en sletter quizzen \`${id}\`.`);
  }
  return errors;
}

function checkTags(baseTags, prTags, plan) {
  const expected = [...baseTags, ...plan.newTags];
  const sortByName = (tags) => [...tags].sort((a, b) => a.name.localeCompare(b.name));
  return isSame(sortByName(expected), sortByName(prTags))
    ? []
    : [`tags.json skulle have præcis disse nye tags: ${show(plan.newTags.map((tag) => tag.name))}.`];
}

function main() {
  const [planFile, filesFile, baseDir, prDir] = process.argv.slice(2);
  if (!prDir) {
    console.error('Brug: node factory/scripts/check-pr-matches-plan.js <plan-kommentar.md> <ændrede-filer.txt> <main-mappe> <pr-mappe>');
    process.exit(2);
  }
  let plan;
  let changedFiles;
  let data;
  try {
    plan = readPlan(fs.readFileSync(planFile, 'utf8'));
    changedFiles = fs.readFileSync(filesFile, 'utf8').split('\n').map((line) => line.trim()).filter(Boolean);
    const read = (dir, file) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    data = {
      baseQuizzes: read(baseDir, 'quizzes.json'), prQuizzes: read(prDir, 'quizzes.json'),
      baseTags: read(baseDir, 'tags.json'), prTags: read(prDir, 'tags.json'),
    };
  } catch (error) {
    console.error('Kunne ikke tjekke PR\'en mod planen: ' + error.message);
    process.exit(2);
  }

  const deviations = [
    ...checkUiChange(plan),
    ...checkFiles(changedFiles, plan),
    ...checkQuizzes(data.baseQuizzes, data.prQuizzes, plan),
    ...checkTags(data.baseTags, data.prTags, plan),
  ];
  if (changedFiles.some((file) => FLAG_PREFIXES.some((prefix) => file.startsWith(prefix)))) {
    deviations.push('FLAGGED: PR\'en ændrer .github/, factory/, app-testene eller app/package.json.');
  }
  if (deviations.length === 0) {
    console.log('PR\'en er præcis planen.');
    process.exit(0);
  }
  for (const deviation of deviations) console.log(deviation);
  process.exit(1);
}

main();
