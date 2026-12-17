import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import GithubSlugger from 'github-slugger';
import { Marked, Parser, TextRenderer } from 'marked';

const source = new URL('../wiki/', import.meta.url);
const target = new URL('../src/app/feature/wiki/generated/', import.meta.url);
const projects = JSON.parse(await readFile(new URL('catalog.json', source), 'utf8'));
const imports = [];
const markdown = new Marked();
const parser = new Parser(markdown.defaults);
const plainText = new TextRenderer();
await mkdir(target, { recursive: true });

for (const project of projects) {
  for (const edition of project.editions) {
    const directory = new URL(`${project.id}/${edition.id}/`, source);
    const files = (await readdir(directory)).filter((file) => file.endsWith('.md'));
    if (!edition.pages.includes('home') || edition.pages.length !== files.length || new Set(edition.pages).size !== files.length ||
      edition.pages.some((page) => !files.includes(`${page}.md`))) {
      throw new Error(`The article list does not match ${directory.pathname}`);
    }

    edition.pages = await Promise.all(edition.pages.map(async (id) => {
      const key = `${project.id}/${edition.id}/${id}`;
      const input = await readFile(new URL(`${id}.md`, directory), 'utf8');
      const tokens = markdown.lexer(input);
      const title = tokens.shift();
      if (title?.type !== 'heading' || title.depth !== 1) {
        throw new Error(`${key} must start with an H1 title`);
      }

      const slugger = new GithubSlugger();
      const sections = [];
      let heading;
      let body = [];
      const flush = () => {
        if (heading || body.length) {
          sections.push({ heading, html: markdown.parser(body) });
          body = [];
        }
      };
      markdown.walkTokens(tokens, (token) => {
        if (token.type === 'link') {
          token.href = token.href.startsWith('#') ? `/wiki/${key}/${token.href}` : wikiLink(token.href, project, edition);
        }
      });
      for (const token of tokens) {
        if (token.type === 'heading') {
          flush();
          const label = parser.parseInline(token.tokens, plainText);
          heading = { id: slugger.slug(label), label, depth: token.depth };
        } else {
          body.push(token);
        }
      }
      flush();
      const file = `${key.replaceAll('/', '_')}.generated`;
      await writeFile(new URL(`${file}.ts`, target), `export default ${JSON.stringify(sections)};\n`);
      imports.push(`  ${JSON.stringify(key)}: () => import('./${file}').then((module) => module.default),`);
      return { id, title: title.text };
    }));
    delete edition.source;
  }
}

await writeFile(new URL('wiki.generated.ts', target), `export const wikiProjects = ${JSON.stringify(projects)};\n` +
  `export const wikiArticles = {\n${imports.sort().join('\n')}\n};\n`);

function wikiLink(href, project, edition) {
  const github = /^https:\/\/github\.com\/crystal-nest\/([^/]+)\/wiki(?:\/([^#?]*))?(#[^?]*)?$/i.exec(href);
  const local = /^([a-z][a-z0-9()-]*)(#[^?]*)?$/i.exec(href);
  if (!github && !local) {
    return href === 'https://crystalnest.it/generator/' ? '/generator/' : href;
  }
  const targetProject = github ? projects.find(({ id }) => id === github[1].toLowerCase()) : project;
  if (!targetProject) {
    return href;
  }
  const targetEdition = targetProject === project ? edition : targetProject.editions[0];
  const page = decodeURIComponent((github ? github[2] : local[1]) || 'home').toLowerCase().replace(/[()]/g, '');
  const fragment = (github ? github[3] : local[2]) || '';
  if (!targetEdition.pages.some((entry) => (typeof entry === 'string' ? entry : entry.id) === page)) {
    if (!github) {
      throw new Error(`Unknown article "${href}" in ${project.id}/${edition.id}`);
    }
    return href;
  }
  return `/wiki/${targetProject.id}/${targetEdition.id}/${page}/${fragment}`;
}
