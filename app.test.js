const test = require('node:test');
const assert = require('node:assert');
const server = require('./app');

test('GET / returns 200 and greeting', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  try {
    const res = await fetch(`http://localhost:${server.address().port}/`);
    assert.strictEqual(res.status, 200);
    assert.match(await res.text(), /Hello/);
  } finally {
    server.close();
  }
});
