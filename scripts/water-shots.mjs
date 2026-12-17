// Water and waterfalls, each view twice in the same frame: the old water (one render) and the new
// (water sees the solid scene behind it).  npm run dev   then   node scripts/water-shots.mjs [tag]
import { mkdirSync } from 'node:fs';
import { BASE_URL, launch, simHelpers } from './lib/browser.mjs';

const tag = process.argv[2] ?? 'cmp';
mkdirSync('playtest-output/water', { recursive: true });
const VIEWS = {
  1: [['pool', 'ch1_camp', [-12.5, 3.2, 10.5], [-16.2, 1.5, 21.5]], ['fall', 'ch1_camp', [-14.4, 4.5, 15.2], [-16.2, 5.5, 22.5]], ['river', 'ch1_landing', [2.5, 2.6, -54], [-6, -0.6, -65]]],
  2: [['span', 'ch2_span', null, null], ['cistern', 'ch2_cistern', null, null]],
  5: [['passage', 'ch5_start', null, null], ['door', 'ch5_sanctum', [-11.5, 1.5, 41.0], [-19, 0.4, 41.5]]],
};
const browser = await launch();
const errs = [];
for (const [ch, views] of Object.entries(VIEWS)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  const { waitSim } = simHelpers(page);
  const E = (f, a) => page.evaluate(f, a);
  await page.goto(BASE_URL);
  await page.waitForFunction(() => window.__TFE?.state().gameState === 'menu', null, { timeout: 120000 });
  await E((n) => window.__TFE.startChapter(n), +ch);
  await page.waitForFunction((n) => window.__TFE.state().chapter === n && window.__TFE.state().gameState === 'playing', +ch, { timeout: 180000 });
  await waitSim(1);
  await E(() => window.__TFE.skipCinematic());
  await waitSim(1.5);
  for (const [name, cp, cam, look] of views) {
    await E((c) => window.__TFE.gotoCheckpoint(c), cp);
    await waitSim(1.2);
    await E(() => window.__TFE.skipCinematic());
    if (cam) await E(([c, l]) => window.__TFE.freeCam(...c, ...l), [cam, look]);
    else await E(() => window.__TFE.clearFreeCam());
    await waitSim(0.8);
    // Freeze time so both shots show the same water.
    await E(() => (window.__TFE.game.clock.timeScale = 0));
    for (const on of [false, true]) {
      await E((on) => (window.__TFE.game.renderer.post.scenePass.twoPhase = on), on);
      await page.waitForTimeout(500);
      await page.screenshot({ path: `playtest-output/water/${tag}-ch${ch}-${name}-${on ? 'new' : 'old'}.png` });
    }
    await E(() => (window.__TFE.game.clock.timeScale = 1));
  }
  await page.close();
}
await browser.close();
console.log(errs.length ? `ERRORS ${errs.slice(0, 3).join(' | ')}` : 'no page errors');
