# Contributing to the Crystal Nest website

## Issues

Search open and closed issues before filing a report. Add new details to a matching issue, even if it is closed. If the proposed fix in a closed issue does not work, open a new issue and link the earlier report.

- Use **Bug report** for unexpected site behavior. The website's error page can open this form with details filled in. Check the page and the prefilled details before submitting.
- Use **Feature request** to describe a change and when it would help.
- Use **Documentation** for instructions about the site itself, including how to use the wiki.
- Use **Localization** for translations of the site's text. For changes to documentation or translations about a specific mod, use that mod's repository, including for mod wiki pages hosted on this site.
- Use **Question** for questions about the site. Maintainers use **Task** for internal work.

## Pull requests

Search for existing PRs and fill in the [PR template](pull_request_template.md). Describe the aim, impact, changes and testing. Include affected routes, browsers, and viewport sizes where applicable. A screenshot or recording can help explain visual changes. Link related issues and use a closing keyword such as `Closes #123` when the PR resolves that issue and targets the default branch. Mark a draft ready when it is ready for review.

## Tracking progress

An acknowledgment confirms that a new report or contribution is queued for vetting. Check the linked Project for its status. Issues also show their Priority in the sidebar.

| Status | Meaning |
| --- | --- |
| To Vet | The item is waiting for initial review. |
| Todo | The item is available to work on. |
| Pending | Work is waiting on a reply or other dependency. |
| In Progress | Work is underway. |
| Done | Triage or work on the card has ended. Check the item itself for its closure or merge outcome. |

| Label | Meaning |
| --- | --- |
| `waiting for author` | The maintainer asked for information or changes. |
| `blocked upstream` | Progress depends on another project. |
| `works as intended` | The reported behavior is expected. |
| `stale` | A waiting item received a reminder and its closure grace period has started. |

| Field | Meaning |
| --- | --- |
| Type | The issue's purpose. Maintainers use Task for internal work. |
| Priority | The public priority in the issue sidebar. It starts blank and can be set to Highest, High, Medium, Low, or None. None means the maintainer has reviewed and deliberately set the issue aside. |
| Affected loaders, Usage, and Side | Organization-wide fields for mod issues. Website forms leave these blank. |
| Title and Repository | Identify the item and its repository. |
| Status and Labels | Track progress and record the reason an item is waiting or closed. |
| Assignees and Reviewers | Show who is assigned to the work and who has been asked to review a PR. |
| Linked pull requests | Show PRs linked to the issue. |
| Parent issue and Sub-issues progress | Show where the issue belongs in a larger task and how its sub-issues are progressing. |
| Created, Updated, and Closed | Show the item's dates. |

## Project setup

The website uses Angular 17. Use Node.js 20.9 or later in the 20.x series and pnpm 8. Clone the repository or your fork, then run:

```sh
pnpm install --frozen-lockfile
pnpm run serve
```

The development server proxies API requests to the deployed site. Run lint and check the production build before submitting a PR:

```sh
pnpm run eslint:show
pnpm exec ng build --output-path dist/contributor-build
```

## Code style

Follow the checked-in EditorConfig, Prettier, and ESLint settings. Enable your editor's integrations for them. The repository recommends the ESLint and Prettier extensions for VS Code.

Use multiline JSDoc for functions, classes and their members, interfaces, type aliases, and enums. Start with a capitalized description ending in punctuation. Leave a blank line before block tags. Use typed `@param` and `@returns` tags when applicable. Match parameter names to the declaration and write tag descriptions as lowercase phrases ending with punctuation. For a constructor documented by its parameters, use an empty `@constructor` tag. Use `@inheritdoc` when an override follows the inherited contract.

```ts
/**
 * Returns the major component of a version.
 *
 * @param {string} version the version to read.
 * @returns {number} the major version.
 */
function majorVersion(version: string): number {
  return Number(version.split('.')[0]);
}
```
