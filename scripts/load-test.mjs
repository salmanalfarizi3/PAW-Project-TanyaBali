const TARGETS = [
  { name: 'GET /', url: 'http://localhost:3000/', method: 'GET' },
  {
    name: 'POST /api/chatbot',
    url: 'http://localhost:3000/api/chatbot',
    method: 'POST',
    body: JSON.stringify({ message: 'Rekomendasi wisata Ubud 2 hari' })
  }
];

function percentile(arr, p) {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = Math.ceil((p / 100) * sorted.length) - 1;
  return Number(sorted[Math.max(0, idx)].toFixed(2));
}

async function runTarget({ name, url, method, body }, concurrency = 4, total = 20) {
  const durations = [];
  const statuses = {};
  let completed = 0;

  async function worker() {
    while (completed < total) {
      completed++;
      const t0 = performance.now();
      try {
        const res = await fetch(url, {
          method,
          headers: body ? { 'Content-Type': 'application/json' } : undefined,
          body
        });
        await res.text();
        statuses[res.status] = (statuses[res.status] || 0) + 1;
      } catch {
        statuses.ERR = (statuses.ERR || 0) + 1;
      }
      durations.push(performance.now() - t0);
    }
  }

  const tStart = performance.now();
  await Promise.all(Array.from({ length: concurrency }, worker));
  const elapsedSec = (performance.now() - tStart) / 1000;

  console.table([
    {
      Endpoint: name,
      p50_ms: percentile(durations, 50),
      p95_ms: percentile(durations, 95),
      p99_ms: percentile(durations, 99),
      RPS: Number((total / elapsedSec).toFixed(2)),
      HTTP_Status: JSON.stringify(statuses)
    }
  ]);
}

for (const t of TARGETS) {
  await runTarget(t, 4, 20);
}