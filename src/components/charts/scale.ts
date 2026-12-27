/** Five axis ticks from 0 to a round number at or above `max`. */
export function axisTicks(max: number): number[] {
  const pow = 10 ** Math.floor(Math.log10(Math.max(max, 4)))
  const top = ([1, 1.2, 1.6, 2, 2.4, 3, 4, 6, 8, 10].find((m) => m * pow >= max) ?? 10) * pow
  return [0, 1, 2, 3, 4].map((i) => Math.round((top / 4) * i))
}
