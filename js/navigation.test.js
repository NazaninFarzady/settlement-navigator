const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function createUi() {
  const handlers = {};
  const elements = {
    app: {
      innerHTML: '',
      addEventListener(type, fn) { handlers[type] = fn; },
      querySelector() { return { focus() {} }; },
      focus() {}
    },
    footer: { innerHTML: '' },
    'demo-badge': { textContent: '' },
    language: { focus() {} },
    'no-results': { hidden: true }
  };
  const document = { documentElement: {}, getElementById(id) { return elements[id]; } };
  const context = vm.createContext({ document, window: { scrollTo() {} }, console });
  for (const file of ['translations.js','script.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
  }
  return {
    elements, document,
    click(action, value = '') {
      handlers.click({ target: { closest() { return { disabled: false, dataset: { action, value } }; } } });
    },
    change(change, value) { handlers.change({ target: { dataset: { change }, value } }); }
  };
}
test('navigation, language switching and progress work across supported languages', () => {
  const ui = createUi();
  for (const language of ['English','Persian','Arabic','Spanish','Turkish','Swahili']) {
    ui.change('language', language);
    assert.match(ui.elements.app.innerHTML, /data-action="start"/);
    assert.doesNotMatch(ui.elements.app.innerHTML, /undefined/);
    ui.click('start');
    ui.click('profile', 'student');
    ui.change('municipality', 'Trondheim');
    ui.click('plan');
    assert.match(ui.elements.app.innerHTML, /Trondheim/);
    ui.click('task', 'healthcare');
    assert.match(ui.elements.app.innerHTML, /https:\/\/www.helsenorge.no/);
    ui.click('toggle', 'healthcare');
    ui.click('back');
    assert.match(ui.elements.app.innerHTML, /value="1" max="6"/);
    ui.click('help');
    assert.match(ui.elements.app.innerHTML, /term-search/);
    ui.click('back');
    ui.click('reset');
  }
  assert.equal(ui.document.documentElement.lang, 'sw');
});
