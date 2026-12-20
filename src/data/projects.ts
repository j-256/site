export const PROJECT_ARTIFACT = Object.freeze({
  RUNNABLE: 'runnable',
  BUNDLE: 'bundle',
} as const);

export type ProjectArtifact = (typeof PROJECT_ARTIFACT)[keyof typeof PROJECT_ARTIFACT];

export const SITE_REPOSITORY = 'j-256/site';

export const PROJECT_META_SOURCE = Object.freeze({
  PUSHED: 'pushed',
  RELEASE: 'release',
  TAG: 'tag',
  STATIC: 'static',
} as const);

export type ProjectMetaSource =
  | { source: typeof PROJECT_META_SOURCE.PUSHED }
  | { source: typeof PROJECT_META_SOURCE.RELEASE }
  | { source: typeof PROJECT_META_SOURCE.TAG }
  | { source: typeof PROJECT_META_SOURCE.STATIC; value: string };

export interface ProjectListing {
  repository: string;
  artifact: ProjectArtifact;
  meta: ProjectMetaSource;
  destination?: { label: 'tour' | 'map' | 'demo'; url: string };
}

export const initialProjectListings: readonly ProjectListing[] = Object.freeze([
  {
    repository: 'j-256/guildcontrol',
    artifact: PROJECT_ARTIFACT.RUNNABLE,
    meta: { source: PROJECT_META_SOURCE.RELEASE },
    destination: { label: 'tour', url: 'https://docs.guildcontrol.lasers.app/generated/contract-explorer#tour' },
  },
  {
    repository: 'j-256/crykit',
    artifact: PROJECT_ARTIFACT.BUNDLE,
    meta: { source: PROJECT_META_SOURCE.PUSHED },
    destination: { label: 'map', url: 'https://crykit.lasers.app/#/map/base/630' },
  },
  { repository: 'j-256/maintainer-hq', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
  {
    repository: 'j-256/stowplan',
    artifact: PROJECT_ARTIFACT.BUNDLE,
    meta: { source: PROJECT_META_SOURCE.RELEASE },
    destination: { label: 'demo', url: 'https://stowplan.lasers.app/demo' },
  },
  { repository: 'j-256/cloudflare-fleet', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/sh', artifact: PROJECT_ARTIFACT.RUNNABLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
]);

export const disclosedProjectListings: readonly ProjectListing[] = Object.freeze([
  { repository: 'j-256/qlomni', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/hookrelay', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/reorg', artifact: PROJECT_ARTIFACT.RUNNABLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/stream-eval', artifact: PROJECT_ARTIFACT.RUNNABLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/agent-skills', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/endpoint-monitor', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/d1-r2-starter-factory', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/git-crypt-vscode', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/p12-generator', artifact: PROJECT_ARTIFACT.RUNNABLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/bm_keyvalidator', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/querypatch', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
  { repository: 'j-256/persistent-clicker', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/timestamp-only', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/rover-dumper', artifact: PROJECT_ARTIFACT.RUNNABLE, meta: { source: PROJECT_META_SOURCE.RELEASE } },
  { repository: 'j-256/binary-watch-face', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
  { repository: 'j-256/plugin_rootfile', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
  { repository: 'j-256/pwa-kit-extensibility', artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
  { repository: SITE_REPOSITORY, artifact: PROJECT_ARTIFACT.BUNDLE, meta: { source: PROJECT_META_SOURCE.PUSHED } },
]);

export const projectListings: readonly ProjectListing[] = Object.freeze([
  ...initialProjectListings,
  ...disclosedProjectListings,
]);

export const projectRepositories = Object.freeze(
  projectListings.map((project) => project.repository)
);
