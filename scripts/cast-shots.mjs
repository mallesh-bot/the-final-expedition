// In-game close-ups of the supporting cast (Corwin + Dace in ch4, Ayme in the epilogue).
//   npm run dev   then   TFE_URL=http://localhost:5199/?debug node scripts/cast-shots.mjs [tag]
import { mkdirSync } from 'node:fs';
import { BASE_URL, launch, simHelpers } from './lib/browser.mjs';

const tag = process.argv[2] ?? 'cast';
mkdirSync('playtest-output/cast', { recursive: true });
const VIEWS = {
  4: ['ch4_camp', [['corwin', 'Corwin'], ['dace', 'Dace']]],
  6: ['ep_start', [['ayme', 'Elder'], ['toby', 'Toby']]],
};
const browser = await launch();
const errs = [];
for (const [ch, [cp, views]] of Object.entries(VIEWS)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  const { waitSim } = simHelpers(page);
  const E = (f, a) => page.evaluate(f, a);
  await page.goto(BASE_URL);
  await page.waitForFunction(() => window.__TFE?.state().gameState === 'menu', null, { timeout: 120000 });
  await E(() => window.__TFE.setQuality('high'));
  await E((n) => window.__TFE.startChapter(n), +ch);
  await page.waitForFunction((n) => window.__TFE.state().chapter === n && window.__TFE.state().gameState === 'playing', +ch, { timeout: 180000 });
  await waitSim(1);
  await E(() => window.__TFE.skipCinematic());
  await E((c) => window.__TFE.gotoCheckpoint(c), cp);
  await waitSim(1.5);
  await E(() => window.__TFE.skipCinematic());
  for (const [name, obj] of views) {
    // Frame the character's armature from the front (its facing), full body then face.
    for (const [suffix, dist, h] of [['body', 2.6, 1.0], ['face', 0.75, 1.62]]) {
      const ok = await E(([n, dist, h]) => {
        const o = window.__TFE.game.renderer.scene.getObjectByName(n);
        if (!o) return false;
        const p = o.getWorldPosition(new o.position.constructor());
        const f = new o.position.constructor(0, 0, 1).applyQuaternion(o.getWorldQuaternion(o.quaternion.clone())).setY(0).normalize();
        window.__TFE.freeCam(p.x + f.x * dist + f.z * 0.4, p.y + h + 0.05, p.z + f.z * dist - f.x * 0.4, p.x, p.y + h, p.z);
        return true;
      }, [obj, dist, h]);
      if (!ok) { console.log('missing', obj); continue; }
      await waitSim(0.8);
      await page.screenshot({ path: `playtest-output/cast/${tag}-${name}-${suffix}.png` });
    }
  }
  await page.close();
}
await browser.close();
console.log(errs.length ? `ERRORS ${errs.slice(0, 3).join(' | ')}` : 'no page errors');
