// After a push: waits for the Pages run of HEAD and compares the live page with the local build. Needs gh.
// node tools/live.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8' }).trim();
const sha = run('git', 'rev-parse', 'HEAD'), repo = JSON.parse(run('gh', 'repo', 'view', '--json', 'nameWithOwner')).nameWithOwner;
let state = {};
for (let k = 0; k < 40 && state.status !== 'completed'; k++) {
  if (k) await new Promise((r) => setTimeout(r, 3000));
  [state = {}] = JSON.parse(run('gh', 'run', 'list', '-R', repo, '-c', sha, '--json', 'status,conclusion') || '[]');
}
console.log(sha.slice(0, 7), state.status, state.conclusion);
const [owner, name] = repo.split('/'), live = Buffer.from(await (await fetch(`https://${owner.toLowerCase()}.github.io/${name}/?v=${sha}`)).arrayBuffer());
console.log('live = local:', live.equals(readFileSync('course.html')));
