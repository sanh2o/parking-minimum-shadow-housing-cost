export function parkingCapexPerUnit(stalls = 1.5, costPerStall = 58000) {
  return stalls * costPerStall;
}
export function monthlyShadowRent(stalls = 1.5, costPerStall = 58000, annualRatePct = 6.5) {
  return (parkingCapexPerUnit(stalls, costPerStall) * (annualRatePct / 100)) / 12;
}
