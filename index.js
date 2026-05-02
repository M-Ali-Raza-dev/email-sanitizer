import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { readFileSync, writeFileSync } from 'fs';

const [input='input.csv', output='output.csv', col='email'] = process.argv.slice(2);
const rows = parse(readFileSync(input), { columns: true, skip_empty_lines: true });
const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const out = rows.map(r => {
  const e = (r[col] || '').toString().trim().toLowerCase().replace(/[\u200B-\u200D\uFEFF]/g, '');
  const valid = re.test(e);
  r[col] = valid ? e : '';
  r.email_valid = valid ? 'true' : 'false';
  return r;
});
writeFileSync(output, stringify(out, { header: true }));
console.log(`OK sanitized ${out.length} rows`);