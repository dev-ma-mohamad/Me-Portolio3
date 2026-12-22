import assert from 'node:assert/strict';
import test from 'node:test';
import { executeTerminalCommand, getAutocompleteSuggestions } from './terminalLogic';

test('terminal help and whoami return authentic portfolio data', () => {
  const help = executeTerminalCommand('help', 'en');
  assert.ok(help.lines.length >= 8);
  assert.equal(help.action.type, 'none');

  const whoami = executeTerminalCommand('whoami', 'en');
  assert.ok(whoami.lines.some((line) => line.text.includes('Mohamed Rahim')));
  assert.ok(whoami.lines.some((line) => line.text.includes('dev-ma-mohamad')));
});

test('terminal skills, projects, and open commands behave accurately', () => {
  const skillsUsed = executeTerminalCommand('skills used', 'en');
  assert.ok(skillsUsed.lines.some((line) => line.text.includes('React')));

  const skillsLearn = executeTerminalCommand('skills learn', 'en');
  assert.ok(skillsLearn.lines.some((line) => line.text.includes('TypeScript')));

  const openValid = executeTerminalCommand('open cineworld', 'en');
  assert.deepEqual(openValid.action, { type: 'navigate', path: '/projects/cineworld' });

  const openInvalid = executeTerminalCommand('open does-not-exist', 'en');
  assert.equal(openInvalid.action.type, 'none');
  assert.equal(openInvalid.lines[0].tone, 'error');
});

test('terminal lang, theme, clear, and autocomplete work cleanly', () => {
  assert.deepEqual(executeTerminalCommand('lang ar', 'en').action, {
    type: 'setLanguage',
    language: 'ar',
  });
  assert.deepEqual(executeTerminalCommand('theme light', 'en').action, {
    type: 'setTheme',
    theme: 'light',
  });
  assert.deepEqual(executeTerminalCommand('clear', 'en').action, { type: 'clear' });

  const openSuggestions = getAutocompleteSuggestions('open c');
  assert.deepEqual(openSuggestions, ['open cineworld']);
});
