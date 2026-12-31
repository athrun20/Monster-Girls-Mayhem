// Runs the Android project's Gradle wrapper (gradlew on Mac and Linux, gradlew.bat on Windows)
// with the tasks given, for example: node scripts/gradle.mjs bundleRelease
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const androidDir = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'android');
const win = process.platform === 'win32';
const cmd = win ? 'gradlew.bat' : './gradlew';
const r = spawnSync(cmd, process.argv.slice(2), { cwd: androidDir, stdio: 'inherit', shell: win });
process.exit(r.status === null ? 1 : r.status);
