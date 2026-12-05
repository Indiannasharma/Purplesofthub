import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('contact destinations stay fixed and match the approved platform URLs', async () => {
  const config = await read('lib/contact-shortlinks.ts');

  assert.match(config, /whatsapp:\s*'https:\/\/wa\.me\/message\/BZBHLH7BJOIHI1'/);
  assert.match(config, /telegram:\s*'https:\/\/t\.me\/PurpleSoftHubSupport'/);
  assert.match(config, /signal:\s*'https:\/\/signal\.me\/#eu\/lbu_bg61ZZGm8zIgUmrvqwhRNlWL4YMymgMYosUEvxl4TvfwBiBDVJh83m74B9Pu'/);
});

test('branded routes issue fixed temporary, non-indexable redirects', async () => {
  for (const [route, platform] of [['whatsapp', 'whatsapp'], ['telegram', 'telegram'], ['signal', 'signal']]) {
    const source = await read(`app/${route}/route.ts`);

    assert.match(source, /NextResponse\.redirect\(CONTACT_SHORTLINKS\./);
    assert.match(source, new RegExp(`CONTACT_SHORTLINKS\\.${platform}`));
    assert.match(source, /status:\s*302/);
    assert.match(source, /'Cache-Control':\s*'no-store'/);
    assert.match(source, /X-Robots-Tag':\s*'noindex, nofollow'/);
    assert.doesNotMatch(source, /searchParams|request\.url/);
  }
});
