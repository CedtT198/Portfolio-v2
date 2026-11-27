// Test de charge léger, sans dépendance. À lancer contre VOTRE serveur (local ou préproduction).
//   node tests/load.js http://localhost:8080/ 50 30     (URL, utilisateurs simultanés, secondes)
const [url, users = '50', secs = '30'] = process.argv.slice(2);
if (!url) { console.error('Usage : node tests/load.js <url> [utilisateurs] [secondes]'); process.exit(2); }
const end = Date.now() + Number(secs) * 1000;
const times = []; let errors = 0;
async function user() {
  while (Date.now() < end) {
    const t = performance.now();
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
      await r.arrayBuffer();
      if (!r.ok) errors++; else times.push(performance.now() - t);
    } catch { errors++; }
    await new Promise((ok) => setTimeout(ok, 500));
  }
}
Promise.all(Array.from({ length: Number(users) }, user)).then(() => {
  times.sort((a, b) => a - b);
  const total = times.length + errors;
  const p95 = times[Math.floor(times.length * 0.95)] ?? Infinity;
  const rate = total ? errors / total : 1;
  console.log(`requêtes: ${total}  erreurs: ${(rate * 100).toFixed(2)} %  p95: ${p95.toFixed(0)} ms`);
  process.exit(rate < 0.01 && p95 < 800 ? 0 : 1);
});