import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parkingCapexPerUnit, monthlyShadowRent } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.types.map(t=>({ ...t, cap: parkingCapexPerUnit(1.5, t.cost), rent: monthlyShadowRent(1.5, t.cost, 6.5) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['type,cost_per_stall,capex_1_5_stalls,monthly_rent_6_5pct', ...rows.map(r=>`${r.id},${r.cost},${r.cap},${r.rent.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Mandatory Parking Shadow Tax', '',
  `Mandating **1.5 underground parking spaces** per new flat adds **$${(rows[2].cap/1000).toFixed(0)}k** to construction cost (**$${rows[2].rent.toFixed(0)}/month** amortized at 6.5%). Deep 3-level basements push that shadow housing tax to **$${(rows[3].cap/1000).toFixed(0)}k ($${rows[3].rent.toFixed(0)}/month)** — even for car-free tenants.`, '',
  '## What This Calculation Cannot Say',
  '- Unbundled parking (selling stalls separately) lets non-drivers opt out of the subsidy.',
  '- Construction prices vary sharply across soil geology, water tables, and seismic codes.', ''
].join('\n'));
console.log('Wrote parking minimum tax results');
