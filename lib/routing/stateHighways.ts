const STATE_HIGHWAYS = [
  "parks highway", "parks hwy",
  "richardson highway", "richardson hwy",
  "steese highway", "steese hwy",
  "alaska highway", "alcan",
  "elliott highway", "elliott hwy",
  "dalton highway", "dalton hwy",
  "tok cutoff",
  "glenn highway", "glenn hwy",
];

export function isStateHighway(address: string): boolean {
  const lower = address.toLowerCase();
  return STATE_HIGHWAYS.some(h => lower.includes(h));
}
