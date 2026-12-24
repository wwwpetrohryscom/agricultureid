import { describe, expect, it } from 'vitest';
import { PRIMARY_NAV } from '../lib/site';
import { topicGroups, calendarTools, quickPaths } from '../lib/navigation';

describe('Topic directory', () => {
  const paths = topicGroups.flatMap((g) => g.links.map((l) => l.href));
  it('assigns each section to a single group and keeps the shortcuts discoverable', () => {
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(topicGroups.map((g) => g.id)).size).toBe(topicGroups.length);
    for (const { href } of [...PRIMARY_NAV, ...quickPaths]) {
      if (href !== '/explore') expect(paths).toContain(href);
    }
  });
  it('offers nine distinct calendar destinations with the original tool names', () => {
    const tools = calendarTools.flatMap((g) => g.items);
    expect(new Set(tools.map((t) => t.path)).size).toBe(9);
    expect(
      tools.every((t) => t.path.startsWith('/') && t.title && t.label),
    ).toBe(true);
  });
});
