export type RiskValues = {
  flood: number;
  cyclone: number;
  seaLevel: number;
  drought: number;
  heatStress: number;
  overall: number;
};

export const getRiskLevel = (score: number) => {
  if (score === 0) return { label: 'Negligible', text: 'text-emerald-600', bg: 'bg-emerald-50', hex: '#4ade80' };
  if (score < 5) return { label: 'Low', text: 'text-amber-600', bg: 'bg-amber-50', hex: '#facc15' };
  if (score < 10) return { label: 'High', text: 'text-orange-600', bg: 'bg-orange-50', hex: '#fb923c' };
  return { label: 'Critical', text: 'text-red-600', bg: 'bg-red-50', hex: '#f87171' };
};

export const getRiskProgressClass = (score: number) => {
  if (score === 0) return 'bg-emerald-500';
  if (score < 5) return 'bg-yellow-500';
  if (score < 10) return 'bg-orange-500';
  return 'bg-red-500';
};

export const getRiskMarkerColor = (score: number) => {
  if (score === 0) return 'green';
  if (score < 5) return 'yellow';
  if (score < 10) return 'orange';
  return 'red';
};

export const getYearJitter = (year: string) => (year === 'FY2024' ? 0 : year === 'FY2023' ? -5.2 : -8.7);

export const applyYearJitter = (value: number, year: string) =>
  Math.max(0, Math.min(100, Number((value + getYearJitter(year)).toFixed(1))));

export const applyYearJitterToRisks = (risks: RiskValues, year: string): RiskValues => ({
  flood: applyYearJitter(risks.flood, year),
  cyclone: applyYearJitter(risks.cyclone, year),
  seaLevel: applyYearJitter(risks.seaLevel, year),
  drought: applyYearJitter(risks.drought, year),
  heatStress: applyYearJitter(risks.heatStress, year),
  overall: applyYearJitter(risks.overall, year),
});

export const consolidateRisks = (sites: Array<{ risks: RiskValues }>): RiskValues => ({
  flood: Math.max(...sites.map((site) => site.risks.flood)),
  cyclone: Math.max(...sites.map((site) => site.risks.cyclone)),
  seaLevel: Math.max(...sites.map((site) => site.risks.seaLevel)),
  drought: Math.max(...sites.map((site) => site.risks.drought)),
  heatStress: Math.max(...sites.map((site) => site.risks.heatStress)),
  overall: Math.max(...sites.map((site) => site.risks.overall)),
});

export const getRiskDistribution = (scores: number[]) => {
  const ranges = [
    { name: '0', count: 0, color: '#4ade80' },
    { name: '0-2', count: 0, color: '#84cc16' },
    { name: '2-5', count: 0, color: '#facc15' },
    { name: '5-10', count: 0, color: '#fb923c' },
    { name: '10+', count: 0, color: '#f87171' },
  ];
  scores.forEach((score) => {
    if (score === 0) ranges[0].count++;
    else if (score <= 2) ranges[1].count++;
    else if (score <= 5) ranges[2].count++;
    else if (score <= 10) ranges[3].count++;
    else ranges[4].count++;
  });
  return ranges;
};
