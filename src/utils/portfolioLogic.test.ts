import assert from 'node:assert/strict';
import test from 'node:test';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import {
  buildMailtoUrl,
  filterProjects,
  filterSkills,
  findProjectsForSkill,
  getAdjacentProjects,
  getDirectionForLanguage,
  getSkillSearchTerm,
  getSkillSummaryStats,
  groupSkillsByCategory,
  sortAndLimitRepos,
  validateContactForm,
  VERIFIED_FALLBACK_REPOS,
} from './portfolioLogic';

test('getDirectionForLanguage returns rtl only for Arabic', () => {
  assert.equal(getDirectionForLanguage('en'), 'ltr');
  assert.equal(getDirectionForLanguage('fr'), 'ltr');
  assert.equal(getDirectionForLanguage('ar'), 'rtl');
});

test('filterProjects filters accurately by category and keyword across technologies', () => {
  const all = filterProjects(PROJECTS, 'all', '', 'en');
  assert.equal(all.length, 6);

  const educational = filterProjects(PROJECTS, 'educational', '', 'en');
  assert.equal(educational.length, 2);
  assert.ok(educational.some((p) => p.slug === 'dom-learning'));
  assert.ok(educational.some((p) => p.slug === 'najm-es6-sprint01'));

  const tmdb = filterProjects(PROJECTS, 'all', 'TMDB', 'en');
  assert.equal(tmdb.length, 1);
  assert.equal(tmdb[0].slug, 'cineworld');
});

test('filterSkills distinguishes used in projects vs currently learning', () => {
  const used = filterSkills(SKILLS, 'used');
  const learning = filterSkills(SKILLS, 'learning');
  assert.equal(used.length + learning.length, SKILLS.length);
  assert.ok(used.some((s) => s.name === 'React'));
  assert.ok(learning.some((s) => s.name === 'TypeScript'));

  const grouped = groupSkillsByCategory(SKILLS);
  assert.ok(grouped.frontend.length > 0);
  assert.ok(grouped.backend.length > 0);
  assert.ok(grouped.tools.length > 0);
  assert.ok(grouped.design.length > 0);
});

test('getSkillSummaryStats and findProjectsForSkill compute accurate counts and aliases', () => {
  const stats = getSkillSummaryStats(SKILLS);
  assert.equal(stats.total, SKILLS.length);
  assert.equal(stats.used + stats.learning, SKILLS.length);
  assert.equal(stats.categories, 4);

  const reactProjects = findProjectsForSkill(PROJECTS, 'React');
  assert.equal(reactProjects.length, 4);

  const supabaseProjects = findProjectsForSkill(PROJECTS, 'Supabase');
  assert.equal(supabaseProjects.length, 3);

  const threeProjects = findProjectsForSkill(PROJECTS, '3D Web Experiences');
  assert.equal(threeProjects.length, 1);
  assert.equal(threeProjects[0].slug, 'personal-portfolio');
  assert.equal(getSkillSearchTerm('3D Web Experiences'), 'Three.js');

  const gitProjects = findProjectsForSkill(PROJECTS, 'Git');
  assert.equal(gitProjects.length, 2);

  const nodeProjects = findProjectsForSkill(PROJECTS, 'Node.js');
  assert.equal(nodeProjects.length, 0);
});

test('validateContactForm rejects invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', subject: 'Hi', message: 'Too short' });
  assert.equal(invalid.name, 'name');
  assert.equal(invalid.email, 'email');
  assert.equal(invalid.subject, 'subject');
  assert.equal(invalid.message, 'message');

  const valid = validateContactForm({
    name: 'Samira Haddad',
    email: 'samira@example.com',
    subject: 'Portfolio inquiry',
    message: 'Hello Mohamed, I would like to discuss a frontend web project.',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoUrl properly encodes subject and body', () => {
  const url = buildMailtoUrl('dev.ma.mohamad@gmail.com', {
    name: 'Samira',
    email: 'samira@example.com',
    subject: 'Hello & Welcome',
    message: 'Testing line 1',
  });
  assert.ok(url.startsWith('mailto:dev.ma.mohamad@gmail.com?subject='));
  assert.ok(url.includes(encodeURIComponent('Hello & Welcome')));
  assert.ok(url.includes(encodeURIComponent('Testing line 1')));
});

test('sortAndLimitRepos excludes forks and respects update order and limit', () => {
  const sample = [
    { ...VERIFIED_FALLBACK_REPOS[0], id: 10, updated_at: '2025-01-01T00:00:00Z', fork: false },
    { ...VERIFIED_FALLBACK_REPOS[1], id: 20, updated_at: '2026-06-01T00:00:00Z', fork: false },
    { ...VERIFIED_FALLBACK_REPOS[0], id: 30, updated_at: '2026-12-01T00:00:00Z', fork: true },
  ];
  const sorted = sortAndLimitRepos(sample, 2);
  assert.equal(sorted.length, 2);
  assert.equal(sorted[0].id, 20);
  assert.equal(sorted[1].id, 10);
});

test('getAdjacentProjects wraps cleanly across project list', () => {
  const adj = getAdjacentProjects(PROJECTS, PROJECTS[0].slug);
  assert.equal(adj.previous?.slug, PROJECTS[PROJECTS.length - 1].slug);
  assert.equal(adj.next?.slug, PROJECTS[1].slug);
});
