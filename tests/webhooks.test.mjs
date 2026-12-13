import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHmac, timingSafeEqual } from 'node:crypto'
import vm from 'node:vm'

const secret = 'test-webhook-secret'
const rawBody = '{"id":"event-1","type":"payment.completed"}'
const timestamp = String(Math.floor(Date.now() / 1000))

for (const [file, timestamped, variable] of [
  ['../wallet.mdx', true, 'WALLET_WEBHOOK_SECRET'],
  ['../loja/webhooks.mdx', false, 'AMETHYS_WEBHOOK_SECRET'],
]) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8')
  const example = [...source.matchAll(/```javascript\n([\s\S]*?)```/g)]
    .map(match => match[1]).find(code => code.includes('timingSafeEqual'))
    .replace("import { createHmac, timingSafeEqual } from 'node:crypto'", '')
  const signature = value => `sha256=${createHmac('sha256', secret)
    .update(timestamped ? `${value}.${rawBody}` : rawBody).digest('hex')}`
  const run = (headers, body = rawBody) => vm.runInNewContext(example, {
    req: { headers }, rawBody: body, createHmac, timingSafeEqual, Buffer, Date,
    process: { env: { [variable]: secret } },
  })

  test(`${file}: aceita assinatura válida e rejeita corpo ou assinatura inválidos`, () => {
    const headers = { 'x-amethys-timestamp': timestamp, 'x-amethys-signature': signature(timestamp) }
    assert.doesNotThrow(() => run(headers))
    assert.throws(() => run(headers, '{}'), /Assinatura inválida/)
    for (const received of [undefined, '', 'sha256=0', `sha256=${'z'.repeat(64)}`, `sha256=${'0'.repeat(64)}`]) {
      assert.throws(() => run({ ...headers, 'x-amethys-signature': received }), /Assinatura inválida/)
    }
    if (timestamped) {
      for (const value of [String(Number(timestamp) - 600), String(Number(timestamp) + 600), '', undefined, 'no']) {
        assert.throws(() => run({ 'x-amethys-timestamp': value, 'x-amethys-signature': signature(value) }), /Assinatura inválida|fora do prazo/)
      }
    }
  })
}
