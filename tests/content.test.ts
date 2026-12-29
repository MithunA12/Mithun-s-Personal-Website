import assert from "node:assert/strict";
import test from "node:test";

import {
  navigation,
  projectFilters,
  projects,
  proofPoints,
  publications,
  recordCategories,
  recordEntries,
  researchThreads,
  skillGroups,
} from "../src/data";
import { makeBurstTrace, makeDemoSignal, toPath } from "../src/lib/signals";

// The only external hosts the site is allowed to link to. A new host has to
// be added here on purpose, which keeps invented links out of the content.
const ALLOWED_EXTERNAL_HOSTS = new Set([
  "github.com",
  "www.linkedin.com",
  "ieeexplore.ieee.org",
  "www.sciencedirect.com",
  "academic.oup.com",
]);

function assertLink(href: string, external: boolean | undefined) {
  if (external) {
    assert.ok(ALLOWED_EXTERNAL_HOSTS.has(new URL(href).host), `unexpected external host in ${href}`);
  } else {
    assert.match(href, /^\/(portfolio|accomplishments|values|ask|contact)?(#[a-z0-9-]+)?$/);
  }
}

test("all six projects are present with unique slugs and complete fields", () => {
  assert.equal(projects.length, 6);
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);

  for (const project of projects) {
    assert.ok(project.problem.length > 0, `${project.slug} needs a problem`);
    assert.ok(project.built.length > 0, `${project.slug} needs a build list`);
    assert.ok(project.role.length > 0, `${project.slug} needs a role`);
    assert.ok(project.stack.length > 0, `${project.slug} needs a stack`);
    assert.ok(project.filters.length > 0, `${project.slug} needs a filter`);
    assert.ok(
      project.evidence.length > 0 || project.evidenceNote,
      `${project.slug} needs evidence or a note explaining its absence`,
    );
    for (const link of project.evidence) assertLink(link.href, link.external);
  }
});

test("every project filter matches at least one project", () => {
  for (const filter of projectFilters) {
    assert.ok(
      projects.some((project) => project.filters.includes(filter)),
      `no project for filter ${filter}`,
    );
  }
});

test("content never links to a resume file or prints contact details", () => {
  const serialized = JSON.stringify({
    navigation,
    projects,
    proofPoints,
    publications,
    recordEntries,
    researchThreads,
    skillGroups,
  });
  assert.doesNotMatch(serialized, /\.pdf/i);
  assert.doesNotMatch(serialized, /mailto:|@[a-z0-9-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(serialized, /\bGPA\b/);
});

test("links in navigation, publications and the record are well formed", () => {
  for (const item of navigation) assertLink(item.href, item.external);
  for (const publication of publications) assertLink(publication.link.href, publication.link.external);
  for (const entry of recordEntries) {
    if (entry.link) assertLink(entry.link.href, entry.link.external);
  }
});

test("record anchors and research threads point at real projects and publications", () => {
  const slugs = new Set(projects.map((project) => project.slug));
  for (const entry of recordEntries) {
    const anchor = entry.link?.href.match(/^\/portfolio#(.+)$/)?.[1];
    if (anchor) assert.ok(slugs.has(anchor), `unknown project anchor ${anchor}`);
  }
  for (const publication of publications) assert.ok(slugs.has(publication.projectSlug));

  const publicationIds = new Set(publications.map((publication) => publication.id));
  for (const thread of researchThreads) {
    for (const id of thread.publicationIds) assert.ok(publicationIds.has(id));
  }
});

test("every record category has entries", () => {
  for (const category of recordCategories) {
    assert.ok(recordEntries.some((entry) => entry.category === category), `empty category ${category}`);
  }
  assert.equal(new Set(recordEntries.map((entry) => entry.id)).size, recordEntries.length);
});

test("synthetic signals are deterministic and finite", () => {
  for (const kind of ["eeg", "ecg"] as const) {
    const first = makeDemoSignal(kind);
    const second = makeDemoSignal(kind);
    assert.deepEqual(first, second);
    assert.equal(first.raw.length, first.clean.length);
    assert.ok([...first.raw, ...first.clean].every(Number.isFinite));
  }

  const trace = makeBurstTrace();
  assert.deepEqual(trace, makeBurstTrace());
  const path = toPath(trace.values, 1200, 120, 44);
  assert.match(path, /^M0\.0 /);
  assert.doesNotMatch(path, /NaN/);
});
