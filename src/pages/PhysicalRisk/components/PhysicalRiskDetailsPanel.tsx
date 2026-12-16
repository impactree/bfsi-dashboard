import React from 'react';
import Icon from '../../../components/ui/AppIcon';
import { getRiskLevel, getRiskProgressClass } from '../riskLogic';

interface PhysicalRiskDetailsPanelProps {
  company: any;
  site: any | null;
}

const riskItems = [
  ['Flood Risk', 'flood', 'Waves'],
  ['Cyclone Risk', 'cyclone', 'Wind'],
  ['Sea Level Rise', 'seaLevel', 'ArrowUpCircle'],
  ['Drought Risk', 'drought', 'Sun'],
  ['Heat Stress Index', 'heatStress', 'Thermometer'],
] as const;

const PhysicalRiskDetailsPanel: React.FC<PhysicalRiskDetailsPanelProps> = ({ company, site }) => {
  const selectedSite = site ?? company.sites[0];
  const risks = selectedSite.risks;

  return (
    <aside className="absolute right-8 top-20 z-20 flex max-h-[calc(100%-7rem)] w-[360px] flex-col overflow-hidden rounded-[28px] border border-white/50 bg-white/30 shadow-[0_16px_48px_rgba(0,0,0,0.12)] backdrop-blur-3xl">
      <div className="border-b border-white/30 bg-white/20 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-white/60">
            <Icon name={site ? 'MapPin' : 'Activity'} size={22} className="text-slate-800" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-black text-slate-950">{site ? selectedSite.name : 'All Assets'}</h2>
            <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-slate-600">
              {site ? selectedSite.businessUnit : 'Consolidated View'}
            </p>
          </div>
        </div>
        <p className="mt-5 flex items-center gap-2 text-xs font-bold text-slate-600">
          <Icon name="Building2" size={14} />
          {company.companyName}
        </p>
      </div>

      <div className="space-y-6 overflow-y-auto p-6">
        <div className="rounded-3xl bg-violet-700 p-5 text-white shadow-xl shadow-violet-500/20">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Overall Physical Risk</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-black">{risks.overall}%</span>
            <span className="text-xs font-bold text-slate-400">{getRiskLevel(risks.overall).label}</span>
          </div>
        </div>

        <div className="space-y-5">
          {riskItems.map(([label, key, icon]) => {
            const score = risks[key];
            return (
              <div key={key}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-800">
                    <Icon name={icon} size={15} />
                    {label}
                  </span>
                  <span className="text-xs font-black text-slate-700">{score}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/50">
                  <div className={`h-full rounded-full transition-all ${getRiskProgressClass(score)}`} style={{ width: `${Math.min(score, 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default PhysicalRiskDetailsPanel;
