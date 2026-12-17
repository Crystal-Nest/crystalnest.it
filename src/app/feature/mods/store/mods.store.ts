import { inject } from '@angular/core';
import { signalStore, type, withComputed, withMethods, withState } from '@ngrx/signals';
import { Events, eventGroup, injectDispatch, on, withEventHandlers, withReducer } from '@ngrx/signals/events';
import Fuse from 'fuse.js';
import { catchError, exhaustMap, filter, map } from 'rxjs';

import { Mod } from '../model/mod.interface';
import { ModsForm } from '../model/mods-form.interface';
import { ModsQuery } from '../model/mods-query.interface';
import { ModsService } from '../service/mods.service';

import { MinecraftVersion } from '~cn/core/model/minecraft-version.type';
import { MOD_LOADERS, ModLoader } from '~cn/core/model/mod-loader.type';
import { ModVersion } from '~cn/core/model/mod-version.type';
import { CoreStore } from '~cn/core/store/core.store';
import { compareMinecraftVersions } from '~cn/shared/function/minecraft-version.function';

interface ModsState {
  mods: Mod[] | null;
  form: ModsForm | null;
}

const initialState: ModsState = { mods: null, form: null };
const supportedLoaders = Object.keys(MOD_LOADERS) as Lowercase<ModLoader>[];

const modsEvents = eventGroup({
  source: 'Mods',
  events: {
    modsRequested: type<void>(),
    modsLoaded: type<Mod[]>(),
    filtersChanged: type<ModsForm>(),
  },
});

export const ModsStore = signalStore(
  withState(initialState),
  withReducer(
    on(modsEvents.modsLoaded, ({ payload }) => ({ mods: payload })),
    on(modsEvents.filtersChanged, ({ payload }) => ({ form: payload })),
  ),
  withComputed(({ mods, form }) => ({
    filteredMods: () => {
      const all = mods();
      const filters = form();
      return all && filters ? filterMods(all, filters) : all;
    },
    minecraftVersions: () => {
      const versions = [...new Set(mods()?.flatMap((mod) => mod.versions))].sort(compareMinecraftVersions);
      return Object.fromEntries(versions.map((version) => [version, version]));
    },
  })),
  withEventHandlers((store, events = inject(Events), service = inject(ModsService), core = inject(CoreStore)) => ({
    loadMods$: events.on(modsEvents.modsRequested).pipe(
      filter(() => store.mods() === null),
      exhaustMap(() => service.getMods().pipe(
        map((response) => modsEvents.modsLoaded(parseMods(response))),
        catchError(core.handleEffectError),
      )),
    ),
  })),
  withMethods(() => {
    const dispatch = injectDispatch(modsEvents);
    return { load: dispatch.modsRequested, filter: dispatch.filtersChanged };
  }),
);

function parseMods(response: ModsQuery): Mod[] {
  return response.data.organization.repositories.nodes
    .filter((repository) => {
      const topics = repository.repositoryTopics.nodes.map(({ topic }) => topic.name);
      return repository.isTemplate || Boolean(repository.releases.totalCount && topics.includes('minecraft-mod') &&
        supportedLoaders.some((loader) => topics.includes(`minecraft-${loader}-mod`)));
    })
    .map((repository) => ({
      name: repository.name,
      title: repository.object.text.match(/!\[(.*) banner\]/)?.[1] || repository.name,
      subtitle: repository.description,
      description: repository.object.text.match(/Description\*\*\n*((.*\n)*?)##/)?.[1]?.trim() || $localize`:@@missingDescription:No description available.`,
      hasWiki: repository.hasWikiEnabled,
      isApi: repository.repositoryTopics.nodes.some((topic) => topic.topic.name === 'mod-api'),
      isTemplate: repository.isTemplate,
      stable: (repository.latestRelease?.name.split('-')[1] as ModVersion) || null,
      latest: (repository.releases.nodes[0]?.name.split('-').slice(1).join('-') as ModVersion) || null,
      loaders: supportedLoaders.filter((loader) => repository.repositoryTopics.nodes.some(({ topic }) => topic.name === `minecraft-${loader}-mod`)),
      versions: (repository.object.text.match(/\[!\[[0-9]+\.[0-9]+(\.[0-9x]+)?\]\(.*?\)\]\(.*?\)/g) ?? [])
        .map((match) => match.match(/([0-9]+\.[0-9]+(\.[0-9x]+)?)/)?.[0] as MinecraftVersion),
      client: checkSide(repository.object.text, 'client'),
      server: checkSide(repository.object.text, 'server'),
      modrinthId: repository.homepageUrl.substring('https://modrinth.com/mod/'.length),
    }));
}

function filterMods(mods: Mod[], { query, advanced, versions, loaders, wiki, api, template, stable, client, server }: ModsForm): Mod[] {
  const matches = filterByName(mods, query);
  if (!advanced) {
    return matches;
  }
  return matches.filter((mod) =>
    versions.every((version) => mod.versions.includes(version)) &&
    loaders.every((loader) => mod.loaders.includes(loader)) &&
    (!wiki || mod.hasWiki) &&
    (!api || mod.isApi) &&
    (!template || mod.isTemplate) &&
    (!stable || mod.stable) &&
    (client === null || mod.client === client) &&
    (server === null || mod.server === server),
  );
}

function filterByName(mods: Mod[], query: string): Mod[] {
  return query
    ? new Fuse(
        mods.map((mod) => ({
          ...mod,
          shorthand: mod.title
            .split(' ')
            .map((word) => word[0])
            .join(''),
        })),
        {
          keys: ['name', 'title', 'shorthand'],
          isCaseSensitive: false,
          minMatchCharLength: 0,
          shouldSort: true,
          threshold: 0.5,
          ignoreLocation: true,
          ignoreFieldNorm: true,
        },
      )
        .search(query)
        .map((result) => result.item)
    : mods;
}

function checkSide(readme: string, side: 'client' | 'server'): boolean {
  return readme.match(/!\[Overlay\]\(.*\/(.*?)\.svg\)/)?.[0].includes(side) ?? false;
}
