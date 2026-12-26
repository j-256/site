import { projectListings } from '../src/data/projects';
import data from '../src/data/project-data.cache.json' with { type: 'json' };
import type { ProjectData } from '../src/lib/project-data-store';
import { describe, expect, it } from 'vitest';

import {
  CAPTURE_CONTEXT,
  CAPTURE_VIEWPORT,
  EXIT_STATUS,
  captureHelp,
  coverRows,
  parseCaptureArguments,
  verifyBrowserExecutable,
} from '../scripts/capture-cover';

const snapshot: ProjectData = data;

describe('parseCaptureArguments', () => {
  it('captures by default and accepts an option terminator', () => {
    expect(parseCaptureArguments([])).toBe('capture');
    expect(parseCaptureArguments(['--'])).toBe('capture');
  });

  it('supports both help flags', () => {
    expect(parseCaptureArguments(['-h'])).toBe('help');
    expect(parseCaptureArguments(['--help'])).toBe('help');
  });

  it('rejects unknown options and positional arguments', () => {
    expect(() => parseCaptureArguments(['--verbose'])).toThrow(/unexpected argument/);
    expect(() => parseCaptureArguments(['cover.png'])).toThrow(/unexpected argument/);
    expect(() => parseCaptureArguments(['--', '--help'])).toThrow(/unexpected argument/);
  });
});

describe('cover capture contract', () => {
  it('uses a complete snapshot and preserves the displayed project order', () => {
    const rows = coverRows();
    expect(rows.map(row => row.name)).toEqual(projectListings.map(item => snapshot[item.repository].name));
    expect(rows[0].prefix).toContain(snapshot[projectListings[0].repository].value);
    expect(() => coverRows({})).toThrow(/refresh-project-cache/);
  });

  it('uses the canonical viewport and stable media preferences', () => {
    expect(CAPTURE_VIEWPORT).toEqual({ width: 1440, height: 1000 });
    expect(CAPTURE_CONTEXT).toEqual({
      colorScheme: 'dark',
      deviceScaleFactor: 4,
      reducedMotion: 'reduce',
      viewport: CAPTURE_VIEWPORT,
    });
  });

  it('documents invocation, dependencies, environment, and statuses', () => {
    const help = captureHelp();
    expect(help).toContain('npm run capture:cover');
    expect(help).toContain('SITE_HOST');
    expect(help).toContain('playwright install chromium');
    expect(help).toContain('synchronize its project asset in dist');
    expect(help).toContain('Exit statuses:');
  });

  it('reports a missing browser as a dependency failure', () => {
    expect(() => verifyBrowserExecutable('/nonexistent/playwright-chromium')).toThrow(
      expect.objectContaining({ exitCode: EXIT_STATUS.MISSING_DEPENDENCY })
    );
  });
});
