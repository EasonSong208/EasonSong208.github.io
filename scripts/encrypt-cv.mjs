import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { text } from 'node:stream/consumers';
import { IV_BYTES, SALT_BYTES, deriveCvKey } from '../src/lib/cv-crypto.mjs';

const [, , sourcePath, outputPath, ...extraArgs] = process.argv;

try {
  if (!sourcePath || !outputPath || extraArgs.length || process.stdin.isTTY) {
    throw new Error('Usage: pipe the password into node scripts/encrypt-cv.mjs <source.pdf> <output.enc>.');
  }
  if (resolve(sourcePath) === resolve(outputPath)) {
    throw new Error('Use an output path different from the source PDF.');
  }

  const pdf = await readFile(sourcePath);
  if (pdf.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw new Error('The source file must be a PDF.');
  }

  const password = (await text(process.stdin)).replace(/\r?\n$/, '');
  if (!password || /[\r\n]/.test(password)) {
    throw new Error('Supply a nonempty, single-line password on standard input.');
  }

  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const key = await deriveCvKey(password, salt, 'encrypt');
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, pdf);
  const encrypted = Buffer.concat([salt, iv, new Uint8Array(ciphertext)]);

  await mkdir(dirname(outputPath), { recursive: true });
  const tempPath = `${outputPath}.${randomUUID()}.tmp`;
  try {
    await writeFile(tempPath, encrypted, { flag: 'wx' });
    await rename(tempPath, outputPath);
  } finally {
    await rm(tempPath, { force: true });
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
