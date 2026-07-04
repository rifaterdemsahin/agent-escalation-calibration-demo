export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function formatDuration(ms) {
  if (ms < 1000) return `${ms.toFixed(0)}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  return `${(ms / 60000).toFixed(1)}m`;
}

export function bar(value, max, width = 20) {
  const safeMax = Math.max(max, 1);
  const safeVal = Math.max(value, 0);
  const filled = Math.min(Math.round((safeVal / safeMax) * width), width);
  const empty = width - filled;
  return '█'.repeat(Math.max(filled, 0)) + '░'.repeat(Math.max(empty, 0));
}

export function pad(str, len) {
  return String(str).padEnd(len);
}

export function percentBar(value, width = 20) {
  return bar(value, 100, width);
}
