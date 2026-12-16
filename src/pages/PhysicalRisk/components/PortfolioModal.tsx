import React, { useState } from 'react';
import { MOCK_PHYSICAL_RISKS } from '../../../constants';
import { physicalRiskData } from '../../../data';
import Icon from '../../../components/ui/AppIcon';
import { getRiskLevel } from '../riskLogic';

const dataFileCompany = {
  companyId: physicalRiskData.metadata.lei,
  companyName: physicalRiskData.metadata.company_name,
  sites: physicalRiskData.features.map((feature: any) => ({
      id: feature.properties.location_name,
      name: feature.properties.location_name,
      businessUnit: feature.properties.asset_type,
      location: { lat: feature.properties.latitude, lng: feature.properties.longitude },
      risks: {
        flood: feature.properties.flood_score,
        cyclone: feature.properties.cyclone_score,
        seaLevel: feature.properties.sea_level_score,
        drought: feature.properties.drought_score,
        heatStress: feature.properties.heat_stress_score,
        overall: feature.properties.physical_risk_score,
      },
    })),
};

export const portfolioCompanies = [
  dataFileCompany,
  ...MOCK_PHYSICAL_RISKS.filter((company) => company.companyName !== dataFileCompany.companyName),
];

const getCriticality = (score: number) => {
  return getRiskLevel(score).hex === '#f87171' ? 'bg-red-500' : getRiskLevel(score).hex === '#fb923c' ? 'bg-orange-500' : getRiskLevel(score).hex === '#facc15' ? 'bg-yellow-500' : 'bg-emerald-500';
};

interface PortfolioModalProps {
  onSelectionChange?: (company: any, site: any | null) => void;
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({ onSelectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCompanyId, setExpandedCompanyId] = useState<string | null>(
    portfolioCompanies[0]?.companyId ?? null,
  );
  const [selectedBU, setSelectedBU] = useState<string | null>(null);
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);

  const filteredCompanies = portfolioCompanies.filter((company) =>
    company.companyName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <aside className="absolute left-8 top-20 z-20 flex max-h-[calc(100%-7rem)] w-80 flex-col overflow-hidden rounded-[28px] border border-white/50 bg-white/30 shadow-[0_16px_48px_rgba(0,0,0,0.12)] backdrop-blur-3xl">
      <div className="border-b border-white/30 bg-white/20 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Icon name="BriefcaseBusiness" size={16} className="text-slate-800" />
          <h2 className="text-sm font-black tracking-tight text-slate-950">Portfolio</h2>
        </div>
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search companies..."
            className="w-full rounded-2xl border border-white/60 bg-white/50 py-2.5 pl-10 pr-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-button-warning/60"
          />
        </div>
      </div>

      <div className="space-y-2 overflow-y-auto p-3">
        {filteredCompanies.map((company) => {
          const isExpanded = expandedCompanyId === company.companyId;
          const businessUnits = Array.from(new Set(company.sites.map((site) => site.businessUnit))).sort();
          const sites = company.sites.filter((site) => !selectedBU || site.businessUnit === selectedBU);
          const maxScore = Math.max(...company.sites.map((site) => Math.max(...Object.values(site.risks))));

          return (
            <div key={company.companyId}>
              <button
                type="button"
                onClick={() => {
                  setExpandedCompanyId(isExpanded ? null : company.companyId);
                  setSelectedBU(null);
                  if (!isExpanded) onSelectionChange?.(company, null);
                }}
                className={`w-full rounded-2xl p-3 text-left transition ${isExpanded ? 'bg-white/70 shadow-sm' : 'hover:bg-white/40'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-slate-900">{company.companyName}</span>
                  <Icon name="ChevronRight" size={16} className={isExpanded ? 'rotate-90 text-slate-700' : 'text-slate-400'} />
                </div>
                <div className="mt-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  <span className={`h-1.5 w-1.5 rounded-full ${getCriticality(maxScore)}`} />
                  {company.sites.length} sites
                </div>
              </button>

              {isExpanded && (
                <div className="space-y-2 px-3 pb-3 pt-1">
                  <div className="flex gap-1 overflow-x-auto pb-1">
                    <button type="button" onClick={() => setSelectedBU(null)} className={`whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-bold ${!selectedBU ? 'bg-slate-900 text-white' : 'bg-white/50 text-slate-600'}`}>
                      All units
                    </button>
                    {businessUnits.map((unit) => (
                      <button key={unit} type="button" onClick={() => setSelectedBU(unit)} className={`whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-bold ${selectedBU === unit ? 'bg-slate-900 text-white' : 'bg-white/50 text-slate-600'}`}>
                        {unit}
                      </button>
                    ))}
                  </div>
                  {sites.map((site) => (
                    <button key={site.id} type="button" onClick={() => { setSelectedSiteId(site.id); onSelectionChange?.(company, site); }} className={`block w-full rounded-xl px-3 py-2 text-left text-[11px] font-bold ${selectedSiteId === site.id ? 'bg-button-warning text-slate-950' : 'bg-white/40 text-slate-700 hover:bg-white/70'}`}>
                      {site.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default PortfolioModal;
