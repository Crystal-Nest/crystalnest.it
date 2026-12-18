import {Branch} from '../model/branch.interface';
import {MODERN_TEMPLATE_MAJOR} from '../model/template.const';

import {MinecraftVersion} from '~cn/core/model/minecraft-version.type';
import {compareMinecraftVersions} from '~cn/shared/function/minecraft-version.function';

export function uses26Template(version: string): boolean {
  return Number(version.split('.')[0]) >= MODERN_TEMPLATE_MAJOR;
}

/**
 * Builds options from existing Minecraft branches in descending version order.
 *
 * @param {Branch[]} branches available repository branches.
 * @returns {Record<MinecraftVersion, MinecraftVersion>} ordered branch names used as both keys and labels.
 */
export function templateVersionOptions(branches: Branch[]): Record<MinecraftVersion, MinecraftVersion> {
  return Object.fromEntries(branches
    .map(({ name }) => name)
    .filter((name): name is MinecraftVersion => /^\d+\.\d+(?:\.\d+)?$/.test(name) && uses26Template(name))
    .sort(compareMinecraftVersions)
    .map((name) => [name, name]));
}
