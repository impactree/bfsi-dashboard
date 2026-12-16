import React, { useEffect, useRef, useState } from 'react';
import Header from '../../components/common/Header';
import Icon from '../../components/ui/AppIcon';
import PortfolioModal from './components/PortfolioModal';
import PhysicalRiskDetailsPanel from './components/PhysicalRiskDetailsPanel';
import { portfolioCompanies } from './components/PortfolioModal';
import { applyYearJitterToRisks, consolidateRisks, getRiskLevel } from './riskLogic';

const grayscaleMapStyle = [
  { elementType: 'geometry', stylers: [{ saturation: -100 }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#444444' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#d9d9d9' }] },
];

const getRiskTextColor = (score: number) => {
  return getRiskLevel(score).text;
};

declare global {
  interface Window {
    google?: any;
  }
}

const PhysicalRiskPage: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedYear, setSelectedYear] = useState('FY2024');
  const [listSearchTerm, setListSearchTerm] = useState('');
  const [expandedListCompanyId, setExpandedListCompanyId] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<any>(portfolioCompanies[0]);
  const [selectedSite, setSelectedSite] = useState<any>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    const apiKey = import.meta.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !mapRef.current) return;

    const initializeMap = () => {
      if (!mapRef.current || !window.google?.maps) return;
      googleMapRef.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 20, lng: 0 },
        zoom: 2,
        mapTypeId: 'roadmap',
        styles: grayscaleMapStyle,
        disableDefaultUI: true,
        zoomControl: true,
        gestureHandling: 'greedy',
      });
      setMapReady(true);
    };

    if (window.google?.maps) {
      initializeMap();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.onload = initializeMap;
    document.head.appendChild(script);

    return () => script.remove();
  }, []);

  useEffect(() => {
    if (!googleMapRef.current) return;
    googleMapRef.current.setMapTypeId(mapType);
    googleMapRef.current.setOptions({ styles: mapType === 'roadmap' ? grayscaleMapStyle : [] });
  }, [mapType]);

  useEffect(() => {
    if (!mapReady || !window.google?.maps || !googleMapRef.current) return;

    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = portfolioCompanies.flatMap((company: any) =>
      company.sites.filter((site: any) => site.location).map((site: any) => {
        const score = site.risks.overall;
        const isSelectedCompany = selectedCompany.companyId === company.companyId;
        const isSelectedSite = selectedSite?.id === site.id;
        const marker = new window.google.maps.Marker({
          map: googleMapRef.current,
          position: site.location,
          title: `${site.name} - ${company.companyName}`,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            fillColor: getRiskLevel(score).hex,
            fillOpacity: isSelectedCompany ? 1 : 0.4,
            strokeWeight: isSelectedCompany ? 4 : 2,
            strokeColor: isSelectedCompany ? '#FFFFFF' : '#FFFFFF80',
            scale: isSelectedSite ? 14 : isSelectedCompany ? 10 : 8,
          },
        });
        marker.addListener('click', () => {
          setSelectedCompany(company);
          setSelectedSite(site);
        });
        return marker;
      }),
    );

    return () => {
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];
    };
  }, [mapReady, selectedCompany, selectedSite]);

  return (
    <div className="h-screen overflow-hidden bg-black">
      <Header />
      <main className="relative h-screen">
        <div className="fixed left-1/2 top-20 z-30 flex -translate-x-1/2 items-center gap-1 rounded-3xl border border-white/50 bg-white/40 p-1.5 shadow-lg backdrop-blur-3xl">
          <div className="border-r border-white/50 px-4 py-2">
            <h1 className="whitespace-nowrap text-sm font-black tracking-tight text-slate-950">Physical Risk Engine</h1>
          </div>
          <button type="button" onClick={() => setViewMode('map')} className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition-all ${viewMode === 'map' ? 'bg-button-warning text-black shadow-lg' : 'text-slate-700 hover:bg-white/50'}`} aria-pressed={viewMode === 'map'}>
            <Icon name="Map" size={14} />
            Map
          </button>
          <button type="button" onClick={() => setViewMode('list')} className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition-all ${viewMode === 'list' ? 'bg-button-warning text-black shadow-lg' : 'text-slate-700 hover:bg-white/50'}`} aria-pressed={viewMode === 'list'}>
            <Icon name="List" size={14} />
            List
          </button>
          <button type="button" className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black text-slate-700 transition-all hover:bg-white/50">
            <Icon name="Activity" size={14} />
            Current Status
          </button>
          <div className="mx-1 h-6 w-px bg-white/50" />
          <label className="flex items-center gap-2 px-3 text-[10px] font-black uppercase tracking-widest text-slate-600">
            Year
            <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)} className="cursor-pointer bg-transparent text-xs font-black normal-case tracking-normal text-slate-900 outline-none">
              <option value="FY2024">FY 2024</option>
              <option value="FY2023">FY 2023</option>
              <option value="FY2022">FY 2022</option>
            </select>
          </label>
        </div>

        <div ref={mapRef} className={viewMode === 'map' ? 'absolute inset-x-0 bottom-0 top-16' : 'hidden'} aria-label="Physical risk world map" />

        {viewMode === 'map' ? (
          <>
            <PortfolioModal onSelectionChange={(company, site) => { setSelectedCompany(company); setSelectedSite(site); }} />
            <PhysicalRiskDetailsPanel company={selectedCompany} site={selectedSite} />
        <div className="fixed bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-3xl border border-slate-700/70 bg-slate-900/80 p-2 shadow-2xl backdrop-blur-3xl">
          <button
            type="button"
            onClick={() => setMapType('roadmap')}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-black transition-all ${
              mapType === 'roadmap'
                ? 'bg-button-warning text-black shadow-lg shadow-button-warning/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
            aria-pressed={mapType === 'roadmap'}
          >
            <Icon name="Map" size={17} />
            Roadmap
          </button>
          <button
            type="button"
            onClick={() => setMapType('hybrid')}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-black transition-all ${
              mapType === 'hybrid'
                ? 'bg-button-warning text-black shadow-lg shadow-button-warning/30'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
            aria-pressed={mapType === 'hybrid'}
          >
            <Icon name="Globe" size={17} />
            Satellite
          </button>
            </div>
          </>
        ) : (
          <div className="absolute inset-x-0 bottom-0 top-16 overflow-y-auto bg-slate-100 px-8 pb-12 pt-28">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-black text-slate-950">Physical Risk Inventory</h1>
                  <p className="mt-2 text-sm font-medium text-slate-600">Physical risk exposure across portfolio assets.</p>
                </div>
                <input value={listSearchTerm} onChange={(event) => setListSearchTerm(event.target.value)} placeholder="Search companies..." className="w-80 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm font-bold text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-button-warning/60" />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-xl">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-200 bg-white/70">
                    <tr>{['Company', 'Flood', 'Cyclone', 'Sea Level', 'Drought', 'Heat Stress', 'Overall'].map((heading) => <th key={heading} className="px-6 py-5 text-xs font-black uppercase tracking-widest text-slate-500">{heading}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {portfolioCompanies.filter((company) => company.companyName.toLowerCase().includes(listSearchTerm.toLowerCase())).map((company) => {
                      const risks = applyYearJitterToRisks(consolidateRisks(company.sites), selectedYear);
                      const isExpanded = expandedListCompanyId === company.companyId;
                      return <React.Fragment key={company.companyId}>
                        <tr onClick={() => setExpandedListCompanyId(isExpanded ? null : company.companyId)} className="cursor-pointer hover:bg-white/70">
                          <td className="px-6 py-5 text-base font-black text-slate-900"><span className={`mr-2 inline-block transition-transform ${isExpanded ? 'rotate-90' : ''}`}>›</span>{company.companyName}<span className="mt-1 block text-xs font-black uppercase tracking-widest text-slate-500">{company.sites.length} sites</span></td>
                          {Object.values(risks).map((risk, index) => <td key={index} className={`px-6 py-5 text-base font-black ${getRiskTextColor(risk)}`}>{risk}%</td>)}
                        </tr>
                        {isExpanded && company.sites.map((site) => <tr key={site.id} className="bg-white/40">
                          <td className="px-6 py-4 pl-12 text-sm font-bold text-slate-700">{site.name}<span className="ml-2 text-xs uppercase tracking-wider text-slate-400">{site.businessUnit}</span></td>
                          {Object.values(applyYearJitterToRisks(site.risks, selectedYear)).slice(0, 6).map((risk, index) => <td key={index} className={`px-6 py-4 text-sm font-black ${getRiskTextColor(risk)}`}>{risk}%</td>)}
                        </tr>)}
                      </React.Fragment>;
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PhysicalRiskPage;
