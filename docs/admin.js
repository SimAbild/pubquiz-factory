// Admin-siden (F8): sender admins opgave til n8n's Intake-webhook på denne computer.
// Nøglen står ALDRIG i koden — siden er offentlig på GitHub Pages. Admin skriver den selv.

const INTAKE_URL = 'http://localhost:15678/webhook/intake';

const form = document.getElementById('intake-form');
const sendButton = document.getElementById('send');
const statusText = document.getElementById('status');

// Én besked pr. statuskode, så admin altid ved, hvad der skete
const ERROR_MESSAGES = {
  400: (data) => data.fejl ?? 'Opgaven blev afvist. Tjek felterne.',
  403: () => 'Forkert admin-nøgle.',
  404: () => 'Fabrikken svarer, men Intake-workflowet er ikke aktivt i n8n.',
  502: (data) => data.fejl ?? 'GitHub svarede ikke. Prøv igen om lidt.',
};

function showStatus(type, ...parts) {
  statusText.className = `status ${type}`;
  statusText.replaceChildren(...parts);
  statusText.hidden = false;
}

function showSuccess(data) {
  const issueLink = document.createElement('a');
  issueLink.href = data.url;
  issueLink.target = '_blank';
  issueLink.rel = 'noopener';
  issueLink.textContent = `Issue #${data.issueNumber}`;
  showStatus('success', issueLink, ' er oprettet. Fabrikken laver en plan inden for ca. 2 minutter.');
}

function setSending(isSending) {
  sendButton.disabled = isSending;
  sendButton.textContent = isSending ? 'Sender…' : 'Send til fabrikken';
}

// Et 403-svar fra n8n er tekst, ikke JSON
async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

async function sendTask(prompt, link, key) {
  const response = await fetch(INTAKE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Admin-Key': key },
    body: JSON.stringify({ prompt, link }),
  });
  return { status: response.status, data: await readJson(response) };
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const prompt = form.prompt.value.trim();
  const link = form.link.value.trim();
  const key = form.key.value;

  // Hurtigt tjek i browseren. n8n tjekker det samme igen — man kan ikke stole på browseren alene.
  if (prompt === '') return showStatus('error', 'Skriv en opgave først.');
  if (key === '') return showStatus('error', 'Skriv admin-nøglen.');

  setSending(true);
  try {
    const { status, data } = await sendTask(prompt, link, key);
    if (status === 201) {
      showSuccess(data);
      form.prompt.value = '';
      form.link.value = '';
    } else {
      const message = ERROR_MESSAGES[status]?.(data) ?? `Uventet svar fra fabrikken (HTTP ${status}).`;
      showStatus('error', message);
    }
  } catch {
    // Netværksfejl: n8n kører ikke, eller browseren har ikke givet siden lov til at kalde localhost
    showStatus(
      'error',
      'Kunne ikke nå fabrikken. Kører Docker og n8n på denne computer? ' +
        'Har browseren spurgt om adgang til apps på denne enhed, så vælg Tillad (ikonet i adresselinjen).',
    );
  } finally {
    setSending(false);
  }
});
