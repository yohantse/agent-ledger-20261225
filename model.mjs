// Four working weeks per month, or 48 per year.
export const WEEKS = 4;
export function calculate(input) {
  const keys = ['team','baseline','draft','review','rework','rate','seat','usage','capture'];
  for (const key of keys) {
    if (!Number.isFinite(input[key]) || input[key] < 0) throw new RangeError('Invalid ' + key);
  }
  if (!Number.isInteger(input.team) || input.team < 1 || input.capture > 100) throw new RangeError('Invalid team or capture');
  const {team, baseline, draft, review, rework, rate, seat, usage, capture} = input;
  const scale = team * WEEKS;
  const grossHours = (baseline - draft) * scale;
  const reviewHours = review * scale;
  const reworkHours = rework * scale;
  const netHours = grossHours - reviewHours - reworkHours;
  // Lost capacity is charged at the full rate. Only positive capacity is discounted.
  const value = netHours * rate * (netHours > 0 ? capture / 100 : 1);
  const cost = team * seat + usage;
  const net = value - cost;
  const hourlyValue = scale * rate * capture / 100;
  const breakEvenGross = cost === 0 ? review + rework : hourlyValue > 0 ? review + rework + cost / hourlyValue : null;
  return {grossHours, reviewHours, reworkHours, netHours, value, cost, net, annual: net * 12,
    roi: cost > 0 ? net / cost * 100 : null, breakEvenGross};
}
