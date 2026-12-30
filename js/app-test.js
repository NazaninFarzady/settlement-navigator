const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../script.js');
const translations = require('../translations.js');
const { createServer } = require('../server.js');

test('all supported languages have complete interface and task data', () => {
  for (const language of Object.keys(app.languages)) {
    assert.equal(app.uiRows[language].length, app.uiKeys.length, language);
    assert.equal(app.descriptions[language].length, app.taskKeys.length, language);
    for (const key of app.taskKeys) assert.ok(translations.planText[language][key], language + ': ' + key);
    assert.ok(translations.text[language].profileTitle);
    assert.ok(translations.glossary[language].fastlegeDesc);
  }
});
test('suggested orders contain each task exactly once', () => {
  for (const profile of ['student','worker','family','refugee','other',null]) {
    const order = app.getOrder(profile);
    assert.deepEqual([...order].sort(), [...app.taskKeys].sort());
  }
});
test('progress counts only known tasks', () => {
  assert.equal(app.getProgress(new Set(['healthcare','unknown'])), 1);
  assert.equal(app.getProgress(new Set()), 0);
});
test('HTML escaping handles special characters', () => {
  assert.equal(app.escapeHtml('<a "x">&'), '&lt;a &quot;x&quot;&gt;&amp;');
});
test('server serves only public assets', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    for (const path of ['/', '/script.js', '/translations.js', '/styles.css']) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200, path);
    }
    assert.equal((await fetch(base + '/package.json')).status, 404);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
