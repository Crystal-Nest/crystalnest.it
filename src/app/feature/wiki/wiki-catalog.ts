import {wikiArticles as articles, wikiProjects} from './generated/wiki.generated';

export {wikiProjects};

export interface WikiSection {
  heading?: {id: string; label: string; depth: number};
  html: string;
}

const wikiArticles: Record<string, (() => Promise<WikiSection[]>) | undefined> = articles;

export function wikiPath(project: string, edition: string, page = 'home'): string {
  return `/wiki/${project}/${edition}/${page}`;
}

export function projectWiki(project: string, page = 'home'): string | undefined {
  const edition = wikiProjects.find(({id}) => id === project)?.editions[0];
  if (edition?.pages.some(({id}) => id === page)) {
    return wikiPath(project, edition.id, page);
  }
  return undefined;
}

export async function loadWikiPage(projectId: string, editionId: string, pageId: string) {
  const project = wikiProjects.find(({id}) => id === projectId);
  const edition = project?.editions.find(({id}) => id === editionId);
  const page = edition?.pages.find(({id}) => id === pageId);
  const load = wikiArticles[`${projectId}/${editionId}/${pageId}`];
  return project && edition && page && load ? {
    project,
    edition,
    page,
    sections: await load()
  } : null;
}
