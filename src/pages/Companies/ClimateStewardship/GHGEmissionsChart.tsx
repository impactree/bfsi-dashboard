import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface HiringProps {
  data?: Array<{
    name: string;
    hiringRate: number;
  }>;
  companyName?: string;
}

export const defaultGHGEmissionsData = [
  { name: 'FY21', hiringRate: 32756 },
  { name: 'FY22', hiringRate: 40330 },
  { name: 'FY23', hiringRate: 48468 },
  { name: 'FY24', hiringRate: 58317 },
  { name: 'FY25', hiringRate: 64659 },
];

export const ghgEmissionsData1 = [
  // Yazaki
  { name: 'FY21', hiringRate: 32756 },
  { name: 'FY22', hiringRate: 40330 },
  { name: 'FY23', hiringRate: 48468 },
  { name: 'FY24', hiringRate: 58317 },
  { name: 'FY25', hiringRate: 64659 },
];

const formatNumberWithCommas = (value: number): string => {
  return value.toLocaleString('en-US');
};

const CustomTooltip = ({ active, payload, label, companyName }: any) => {
  if (active && payload && payload.length) {
    const isTrainingCoverageCompany =
      companyName && (companyName.includes('Bosch') || companyName.includes('Sona Comstar'));

    const formatValue = (value: number) => {
      if (isTrainingCoverageCompany) {
        return `${value} tCO₂e`;
      }
      return formatNumberWithCommas(value);
    };

    const valueName = isTrainingCoverageCompany
      ? 'Total Emissions Breakdown'
      : 'Total Emissions Breakdown';

    return (
      <div className="bg-background-card p-3 border border-border-primary rounded-lg shadow-lg">
        <p className="text-text-primary text-sm font-semibold">{`Period: ${label}`}</p>
        <p className="text-sm" style={{ color: '#10B981' }}>
          {`${valueName}: ${formatValue(payload[0].value)}`}
        </p>
      </div>
    );
  }
  return null;
};

const GHGEmissionsChart = ({ data = defaultGHGEmissionsData, companyName }: HiringProps | any) => {
  const isTrainingCoverageCompany =
    companyName && (companyName.includes('Bosch') || companyName.includes('Sona Comstar'));

  const maxValue = Math.max(...data.map((item: any) => item.hiringRate));
  const yAxisMax = isTrainingCoverageCompany
    ? 100 // For training coverage, max is always 100%
    : Math.ceil(maxValue * 1.2);

  const formatYAxisTick = (value: number): string => {
    if (isTrainingCoverageCompany) {
      return `${value} tCO₂e`;
    }
    return formatNumberWithCommas(value);
  };

  const lineName = isTrainingCoverageCompany
    ? 'Total Emissions Breakdown'
    : 'Total Emissions Breakdown';

  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-3 sm:px-4">
        <h2 className="text-lg font-bold text-primary-dark">
          {companyName
            ? `${isTrainingCoverageCompany ? 'Total Emissions Breakdown' : 'Total Emissions Breakdown'}`
            : 'Total Emissions Breakdown'}
        </h2>
      </div>

      <div className="w-full flex-grow" style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid stroke="#f3f4f6" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
              tick={{ fontSize: 12, fill: '#6b7280' }}
            />
            <YAxis
              domain={[0, yAxisMax]}
              tickCount={6}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickFormatter={formatYAxisTick}
            />
            <Tooltip content={<CustomTooltip companyName={companyName} />} />
            <Line
              type="linear"
              dataKey="hiringRate"
              name={lineName}
              stroke="#10B981"
              strokeWidth={2}
              dot={{ r: 4, stroke: '#10B981', strokeWidth: 2, fill: 'white' }}
              activeDot={{ r: 6, stroke: '#fba900', strokeWidth: 2, fill: '#10B981' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GHGEmissionsChart;
