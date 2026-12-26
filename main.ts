import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Midnight Kitchen (original, inspired by Black Opium)
30g batch, ~15%: 4.5g oils + 25.5g perfumer's alcohol.
Black coffee absolute 1.25g; vanilla absolute 0.85g; cedarwood 0.70g; patchouli 0.55g; jasmine absolute 0.45g; orange blossom absolute 0.35g; pear accord 0.20g; pink pepper oil 0.15g.
Bitter black coffee leads; vanilla only softens its edge. Low sweetness: deep gourmand, not a cafe drink or dessert. Florals/pear lift; patchouli/cedar ground without swamping. Too sweet? Next batch swap 0.10g vanilla for coffee.
Weigh, don't count drops. In clean glass mix patchouli, cedar, coffee, vanilla; swirl. Add jasmine, orange blossom, then pear, pink pepper. Add alcohol, cap, label/date.
Macerate 2-3 weeks dark/cool; shake daily week 1, then weekly. Rest 48h, filter if cloudy, cure 1 more week. Store upright, cool/dark.
Safety: check supplier/IFRA limits; never wear undiluted. Patch-test inner elbow 24h; stop if irritation. Avoid eyes/broken skin/flame: flammable.`;

const count = [...recipe].length;
if (count < 1 || count > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${count}`);
}

let out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, recipe, "utf8");
} catch {
  out = "output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, recipe, "utf8");
}

console.log(recipe);
console.log(`\n[${count} characters -> ${out}]`);
