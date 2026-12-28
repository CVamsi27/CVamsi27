// Node 22+. All responses come from RetryProbe's mock transport.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertBudget } from '@veillelabs/retryprobe';

function retry(request) {
  let status = request();
  for (let attempt = 2; attempt <= 3 && (status === 429 || status === 503); attempt++) {
    status = request();
  }
  return status;
}

test('a retrying wrapper can multiply the sends hidden inside an SDK', async () => {
  const stacked = send => retry(() => retry(send)) === 200;
  await assert.rejects(assertBudget(stacked, { maxAttempts: 3 }), /rate_limit made 9 sends/);
});

test('one retry owner keeps the same recovery within three sends', async () => {
  const single = send => retry(send) === 200;
  const trace = await assertBudget(single, { maxAttempts: 3 });
  assert.deepEqual(trace.recovery.statuses, [503, 200]);
  assert.deepEqual(trace.rate_limit.statuses, [429, 429, 429]);
  assert.deepEqual(trace.auth.statuses, [401]);
});
