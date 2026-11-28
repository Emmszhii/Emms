// Writes src/data/activity.json: commit counts per client system.
// Repo names are private, so they come from the WORK_REPOS env var (a GitHub secret),
// or from docs/private/work-repos.json on the owner's machine. Only the project id,
// commit count and last push date are written out.
//
// WORK_REPOS = {"hr-payroll": ["owner/repo"], ...}
// WORK_GH_TOKEN = token that can read those repos
// WORK_GH_LOGIN = the author to count (default EmmanuelManalo)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const token = process.env.WORK_GH_TOKEN;
const login = (process.env.WORK_GH_LOGIN || 'EmmanuelManalo').toLowerCase();
const localMap = new URL('../docs/private/work-repos.json', import.meta.url);
const map = process.env.WORK_REPOS
  ? JSON.parse(process.env.WORK_REPOS)
  : existsSync(localMap) && JSON.parse(readFileSync(localMap, 'utf8'));
const out = new URL('../src/data/activity.json', import.meta.url);

if (!token || !map) {
  console.log('WORK_GH_TOKEN or WORK_REPOS missing; keeping the committed activity.json');
  process.exit(0);
}

const gh = async (path) => {
  const res = await fetch(`https://api.github.com/${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`${res.status} on a repo request`); // never log the path: it is private
  return res.json();
};

try {
  const projects = [];
  for (const [id, repos] of Object.entries(map)) {
    let commits = 0;
    let lastPush = '';
    for (const repo of repos) {
      const [info, people] = await Promise.all([gh(`repos/${repo}`), gh(`repos/${repo}/contributors?per_page=100`)]);
      commits += people.find((p) => p.login?.toLowerCase() === login)?.contributions ?? 0;
      if (info.pushed_at > lastPush) lastPush = info.pushed_at;
    }
    projects.push({ id, commits, lastPush: lastPush.slice(0, 10) });
  }
  projects.sort((a, b) => b.commits - a.commits);
  writeFileSync(out, JSON.stringify({ builtAt: new Date().toISOString().slice(0, 10), projects }, null, 2) + '\n');
  console.log(`activity.json written for ${projects.length} projects`);
} catch (err) {
  console.log(`Fetch failed (${err.message}); keeping the committed activity.json`);
}
