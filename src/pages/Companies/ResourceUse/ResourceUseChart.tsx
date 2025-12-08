import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';

interface EnergyMetricsProps {
  data?: Array<{
    category: string;
    employees: number;
    color: string;
  }>;
}

export const defaultResourceUseData = [
  { category: 'Solar Electricity', usage: 13639, color: '#5DD0A7' },
  { category: 'Grid Electricity', usage: 295130, color: '#3B82F6' },
  { category: 'Fuel (Non-Renewable)', usage: 83923, color: '#F97316' },
];

export const resourceUseData1 = [
  // Yazaki
  { category: 'Solar Electricity', usage: 13639, color: '#5DD0A7' },
  { category: 'Grid Electricity', usage: 295130, color: '#3B82F6' },
  { category: 'Fuel (Non-Renewable)', usage: 83923, color: '#F97316' },
];

const formatNumberWithCommas = (value: number): string => {
  return value.toLocaleString('en-IN');
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2">
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-sm text-muted-foreground">
          Energy:{' '}
          <span className="text-foreground font-medium">
            {formatNumberWithCommas(payload[0].value)}
          </span>{' '}
          GJ
        </p>
      </div>
    );
  }
  return null;
};

const ResourceUseChart = ({ data = defaultResourceUseData }: EnergyMetricsProps | any) => {
  const totalEmployees = data?.reduce((sum: any, item: any) => sum + item?.employees, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-1 gap-3 mb-3 p-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Energy by source</h3>
          {/* <p className="text-sm text-muted-foreground">
            Total: {formatNumberWithCommas(totalEmployees || 0)} Employees
          </p> */}
        </div>
      </div>

      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            layout="vertical"
            barSize={20}
            margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
          >
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={formatNumberWithCommas}
            />
            <YAxis
              type="category"
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#374151', fontWeight: 500 }}
              width={120}
            />

            <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} content={<CustomTooltip />} />

            <defs>
              {data.map((entry: any, index: any) => (
                <linearGradient
                  key={`grad-${index}`}
                  id={`grad-${index}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor={entry.color} stopOpacity={0.7} />
                  <stop offset="100%" stopColor={entry.color} stopOpacity={1} />
                </linearGradient>
              ))}
            </defs>

            <Bar dataKey="usage" radius={[0, 6, 6, 0]} name="Usage">
              {data.map((_: any, index: any) => (
                <Cell key={`cell-${index}`} fill={`url(#grad-${index})`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ResourceUseChart;
