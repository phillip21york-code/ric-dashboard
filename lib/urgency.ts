export function ageBorderClass(ageHours: number): string {
  if (ageHours > 72) return 'border-status-negative-accent'
  if (ageHours >= 24) return 'border-status-warning-accent'
  return 'border-edge'
}
