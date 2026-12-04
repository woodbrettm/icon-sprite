#!/usr/bin/node

import { mkdir } from 'node:fs/promises';
import path from 'node:path';

import { consola } from 'consola';
import { buildSprite, exportSpriteToFile } from 'icon-sprite';

/*
  Outputs a sprite.svg to a build folder for inspection
*/

main();

async function main() {
  consola.start('Building sprite...');

  try {
    const currentDir = import.meta.dirname;

    const inputDir = path.join(currentDir, './icons');
    const outputDir = path.join(currentDir, './build');
    const outputPath = path.join(outputDir, './sprite.svg');

    const spriteStr = await buildSprite(inputDir);

    await mkdir(outputDir, { recursive: true });
    exportSpriteToFile(spriteStr, outputPath);

    consola.success('Completed');
  } catch (err) {
    consola.error(err);
    process.exitCode = 1;
  }
}
