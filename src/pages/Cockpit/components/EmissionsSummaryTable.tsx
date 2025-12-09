import React, { useState } from 'react';
import Icon from '../../../components/ui/AppIcon';
import Button from '../../../components/ui/Button';
import ButtonWithIcon from '../../../components/ui/ButtonWithIcon';

interface SectorData {
  id: number;
  sector: string;
  emissions: number;
  portfolio: number;
  varchange: number;
  components: number;
  material: number;
  trend: number;
  // trend: number[];
}

type SortableColumn = 'emissions' | 'portfolio' | 'varchange' | 'components' | 'material' | 'trend';
type SortOrder = 'asc' | 'desc';

const EmissionsSummaryTable: React.FC = () => {
  const [sortBy, setSortBy] = useState<SortableColumn>('emissions');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedSectors, setSelectedSectors] = useState<number[]>([]);

  // {
  //     id: 1,
  //     sector: 'Energy',
  //     emissions: 0,
  //     portfolio: 0,
  //     varchange: 0,
  //     components: 0,
  //     material: 0,
  //     trend:0
  //     // trend: [65, 70, 68, 62, 58, 55, 52],
  //   },
  const sectorData: SectorData[] = [
    {
      id: 1,
      sector: 'Automobile (Including Ancillary)',
      emissions: 705000,
      portfolio: 48,
      varchange: 9,
      components: 72,
      material: 1,
      trend: 3.2,
    },
    {
      id: 2,
      sector: 'Renewable Energy & Clean Power',
      emissions: 65000,
      portfolio: 12,
      varchange: -6,
      components: 28,
      material: 0,
      trend: 6.7,
    },
    {
      id: 3,
      sector: 'Real Estate & Infrastructure Development',
      emissions: 530000,
      portfolio: 18,
      varchange: 12,
      components: 78,
      material: 1,
      trend: -4.2,
    },
    {
      id: 4,
      sector: 'Consumer Goods & Specialty Materials',
      emissions: 260000,
      portfolio: 8,
      varchange: 4,
      components: 55,
      material: 0,
      trend: -1.5,
    },
    {
      id: 5,
      sector: 'Technology, Logistics & Business Services',
      emissions: 195000,
      portfolio: 9,
      varchange: 6,
      components: 46,
      material: 0,
      trend: 0,
    },
    {
      id: 6,
      sector: 'Aerospace & Defence Manufacturing',
      emissions: 120000,
      portfolio: 5,
      varchange: 5,
      components: 52,
      material: 0,
      trend: 2.5,
    },
  ];
  const handleSort = (column: SortableColumn) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const handleSectorSelect = (sectorId: number) => {
    setSelectedSectors((prev) =>
      prev.includes(sectorId) ? prev.filter((id) => id !== sectorId) : [...prev, sectorId]
    );
  };

  const sortedData = [...sectorData].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getSortIcon = (column: SortableColumn) => {
    if (sortBy !== column) return 'ArrowUpDown';
    return sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const getChangeColor = (change: number) => {
    if (change > 3) return '#22be8a';
    if (change < 3) return '#f26262';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change: number) => {
    if (change > 3) return 'TrendingUp';
    if (change < 3) return 'TrendingDown';
    return 'Minus';
  };

  const handleExport = () => {
    console.log('Exporting sector data...');
  };

  const handleDrillDown = (sector: string) => {
    console.log(`Drilling down into ${sector} sector...`);
  };

  return (
    <div
      // className="bg-card border border-border rounded-lg shadow-elevation-1 h-full flex flex-col"
      className="bg-card border border-border rounded-lg h-full flex flex-col shadow-elevation-1"
      style={{ background: 'white' }}
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground">Emissions by Sector</h3>
            <p className="text-md text-muted-foreground">
              Portfolio transactions and performance metrics
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <ButtonWithIcon
              variant="outline"
              size="sm"
              // text_font_size="text-sm"
              // text_line_height="leading-md"
              // style={{ border: 'none' }}
            >
              <Icon name="Download" size={12} />
              <span className="ml-1">Export</span>
            </ButtonWithIcon>

            <ButtonWithIcon
              variant="outline"
              size="sm"
              // text_font_size="text-sm"
              // text_line_height="leading-md"
              // style={{ border: 'none' }}
            >
              <Icon name="Filter" size={12} />
              <span className="ml-1">Filter</span>
            </ButtonWithIcon>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-muted/50 sticky top-0">
            <tr>
              <th className="text-left p-3 w-[150px]">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="rounded border-border"
                    checked={selectedSectors.length === sectorData.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedSectors(sectorData.map((s) => s.id));
                      } else {
                        setSelectedSectors([]);
                      }
                    }}
                  />
                  <span className="text-md font-medium text-foreground">Sector</span>
                </div>
              </th>

              <th className="text-right p-3 w-[120px]">
                <button
                  onClick={() => handleSort('emissions')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Emissions (tCO₂e)</span>
                  <Icon name={getSortIcon('emissions')} size={14} />
                </button>
              </th>

              <th className="text-right p-3 w-[100px]">
                <button
                  onClick={() => handleSort('portfolio')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Portfolio %</span>
                  <Icon name={getSortIcon('portfolio')} size={14} />
                </button>
              </th>

              <th className="text-right p-3 w-[100px]">
                <button
                  onClick={() => handleSort('varchange')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Var Change</span>
                  <Icon name={getSortIcon('varchange')} size={14} />
                </button>
              </th>

              <th className="text-right p-3 w-[100px]">
                <button
                  onClick={() => handleSort('components')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Components</span>
                  <Icon name={getSortIcon('components')} size={14} />
                </button>
              </th>

              <th className="text-right p-3 w-[100px]">
                <button
                  onClick={() => handleSort('material')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Material</span>
                  <Icon name={getSortIcon('material')} size={14} />
                </button>
              </th>

              <th className="text-right p-3 w-[100px]">
                <button
                  onClick={() => handleSort('trend')}
                  className="flex items-center space-x-1 text-md font-medium text-foreground hover:text-primary transition-colors duration-150 ml-auto"
                >
                  <span>Trend</span>
                  <Icon name={getSortIcon('trend')} size={14} />
                </button>
              </th>

              {/* <th className="text-center p-3 w-[120px]">
                <span className="text-md font-medium text-foreground">Trend</span>
              </th> */}

              <th className="text-center p-3 w-[100px]">
                <span className="text-md font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {sortedData.map((sector, index) => (
              <tr
                key={sector.id}
                className={`border-b border-border hover:bg-muted/30 transition-colors duration-150 ${
                  selectedSectors.includes(sector.id) ? 'bg-primary/5' : ''
                }`}
              >
                <td className="p-3">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      className="rounded border-border"
                      checked={selectedSectors.includes(sector.id)}
                      onChange={() => handleSectorSelect(sector.id)}
                    />
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          index === 0
                            ? 'bg-violet-500'
                            : index === 1
                              ? 'bg-blue-500'
                              : index === 2
                                ? 'bg-indigo-500'
                                : index === 3
                                  ? 'bg-purple-500'
                                  : 'bg-cyan-500'
                        }`}
                      />
                      <span className="text-md font-medium text-foreground">{sector.sector}</span>
                    </div>
                  </div>
                </td>

                <td className="p-3 text-right">
                  <span className="text-md font-medium text-foreground">
                    {sector.emissions.toLocaleString()}
                  </span>
                </td>

                <td className="p-3 text-right">
                  <span className="text-md text-foreground">{sector.portfolio}%</span>
                </td>

                <td className="p-3 text-right">
                  <div
                    className={`flex items-center justify-end space-x-1 ${getChangeColor(sector.varchange)}`}
                  >
                    <Icon
                      name={getChangeIcon(sector.varchange)}
                      size={14}
                      color={getChangeColor(sector.varchange)}
                    />
                    <span className="text-md font-medium">{sector.varchange}%</span>
                  </div>
                </td>

                <td className="p-3 text-right">
                  <span className="text-md text-foreground">{sector.components}</span>
                </td>

                <td className="p-3 text-right">
                  <span className="text-md text-foreground">{sector.material}</span>
                </td>

                <td className="p-3 text-right">
                  <div
                    className={`flex items-center justify-end space-x-1 ${getChangeColor(sector.trend)}`}
                  >
                    <Icon
                      name={getChangeIcon(sector.trend)}
                      size={14}
                      color={getChangeColor(sector.trend)}
                    />
                    <span className="text-md font-medium">{sector.trend}%</span>
                  </div>
                </td>
                {/* <td className="p-3">
                  <div className="flex items-center justify-center space-x-1 h-6">
                    {sector.trend.map((point, idx) => (
                      <div
                        key={idx}
                        className="w-1 text-foreground rounded-sm"
                        style={{ height: `${point * 0.3}px`, backgroundColor: 'purple' }}
                        title={`${point}`}
                      />
                    ))}
                  </div>
                </td> */}

                <td className="p-3">
                  <div className="flex items-center justify-center">
                    <ButtonWithIcon
                      variant="outline"
                      size="sm"
                      // text_font_size="text-md"
                      // text_line_height="leading-md"
                      // style={{ border: 'none', fontWeight: 'normal' }}
                      onClick={() => handleDrillDown(sector.sector)}
                    >
                      <Icon name="ExternalLink" size={12} />
                      <span className="ml-1">Details</span>
                    </ButtonWithIcon>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 border-t border-border bg-muted/20">
        <div className="flex items-center justify-between text-md">
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground">
              {selectedSectors.length > 0
                ? `${selectedSectors.length} sectors selected`
                : 'No sectors selected'}
            </span>
            {selectedSectors.length > 0 && (
              <ButtonWithIcon
                variant="outline"
                size="sm"
                // text_font_size="text-sm"
                // text_line_height="leading-md"
                // style={{ border: 'none' }}
              >
                <span className="ml-1">Compare Selected</span>
              </ButtonWithIcon>
            )}
          </div>

          <div className="text-muted-foreground text-md">
            Total: {sectorData.reduce((sum, sector) => sum + sector.emissions, 0).toLocaleString()}{' '}
            tCO₂e
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmissionsSummaryTable;
