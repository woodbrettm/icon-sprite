import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';

import { buildSprite } from 'icon-sprite';
import { exportSpriteToFile } from 'icon-sprite';

describe('output of icon-sprite build functions', () => {
  let tmpDir!: string;
  let expSprite!: string;
  let resSprite!: string;
  let buildOutput!: string;

  before(async () => {
    tmpDir = await mkdtemp(path.join(os.tmpdir(), 'icon-sprite-'));
    const currDir = import.meta.dirname;

    const expSpritePath = path.resolve(
      currDir,
      './fixtures/sprites/sprite.svg',
    );
    expSprite = await readFile(expSpritePath, 'utf-8');

    const inputDir = path.resolve(currDir, './fixtures/icons');
    buildOutput = await buildSprite(inputDir);

    const outFile = path.join(tmpDir, 'sprite.svg');
    await exportSpriteToFile(buildOutput, outFile);

    resSprite = await readFile(outFile, 'utf-8');
  });

  after(async () => {
    if (tmpDir) {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  test('build output matches the expected sprite', () => {
    assert.equal(buildOutput, expSprite);
  });

  test('output file matches the expected sprite', () => {
    assert.equal(resSprite, expSprite);
  });
});
