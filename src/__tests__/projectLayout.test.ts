// The homepage grid must stay balanced with three projects: stacked cards on
// phones and tablets, cards on their side from 1024px (no card alone on a row,
// none squeezed), and three equal columns from 1280px.
// Read as text at run time (Vitest stubs CSS imports); the module name is
// built at run time so the browser type-check needs no Node typings.
// Vitest runs from the project root.
const fs: { readFileSync(path: string, encoding: 'utf8'): string } = await import(/* @vite-ignore */ `node:${'fs'}`);
const root = (globalThis as unknown as { process: { cwd(): string } }).process.cwd();
const css = fs.readFileSync(`${root}/src/styles.css`, 'utf8').replace(/\s+/g, ' ');

describe('Three-project layout', () => {
  it('stacks cards below 1024px, with no columns defined for the grid itself', () => {
    expect(css).toMatch(/\.projects__grid \{ display: grid; gap: 28px; margin-top: 36px; \}/);
  });

  it('lays each card on its side between 1024px and 1279px, never two columns', () => {
    expect(css).toMatch(/@media \(min-width: 1024px\) and \(max-width: 1279px\) \{ \.project-card \{ flex-direction: row; \}/);
    expect(css).not.toMatch(/\.projects__grid \{[^}]*repeat\(2,/);
  });

  it('shows three equal columns from 1280px', () => {
    expect(css).toMatch(/@media \(min-width: 1280px\) \{ \.projects__grid \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/);
  });
});
