import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

test('analytics tag and Shelled provenance files stay in place', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(html, /src="https:\/\/app\.merryshipmas\.com\/u\.js"/)
  assert.match(html, /data-project="marginpulse-53cbf3"/)
  for (const file of ['PROMPT_WIZARD.md', 'SHELLED_ORIGINAL_README.md', 'shelled-proof.png']) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, file)
  }
})
