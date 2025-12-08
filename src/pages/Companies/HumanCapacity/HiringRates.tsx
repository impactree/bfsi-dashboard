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

export const defaultHiringData = [
  { name: 'Jan', hiringRate: 1.2 },
  { name: 'Feb', hiringRate: 0.9 },
  { name: 'Mar', hiringRate: 1.1 },
  { name: 'Apr', hiringRate: 1.0 },
  { name: 'May', hiringRate: 0.8 },
  { name: 'Jun', hiringRate: 1.3 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 0.9 },
  { name: 'Sep', hiringRate: 1.2 },
];

export const hiringData1 = [
  // Yazaki
  { name: 'Jan', hiringRate: 1.0 },
  { name: 'Feb', hiringRate: 0.7 },
  { name: 'Mar', hiringRate: 1.2 },
  { name: 'Apr', hiringRate: 0.9 },
  { name: 'May', hiringRate: 0.8 },
  { name: 'Jun', hiringRate: 1.1 },
  { name: 'Jul', hiringRate: 0.9 },
  { name: 'Aug', hiringRate: 1.0 },
  { name: 'Sep', hiringRate: 1.3 },
];

export const hiringData2 = [
  // LEONI India
  { name: 'Jan', hiringRate: 1.1 },
  { name: 'Feb', hiringRate: 0.8 },
  { name: 'Mar', hiringRate: 1.0 },
  { name: 'Apr', hiringRate: 0.7 },
  { name: 'May', hiringRate: 0.9 },
  { name: 'Jun', hiringRate: 1.2 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 0.9 },
  { name: 'Sep', hiringRate: 1.1 },
];

export const hiringData3 = [
  // Aptiv
  { name: 'Jan', hiringRate: 1.3 },
  { name: 'Feb', hiringRate: 1.0 },
  { name: 'Mar', hiringRate: 1.1 },
  { name: 'Apr', hiringRate: 0.8 },
  { name: 'May', hiringRate: 1.0 },
  { name: 'Jun', hiringRate: 1.2 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 1.1 },
  { name: 'Sep', hiringRate: 1.2 },
];

export const hiringData4 = [
  // Bosch
  { name: 'FY21', hiringRate: 395034 },
  { name: 'FY22', hiringRate: 402614 },
  { name: 'FY23', hiringRate: 421338 },
  { name: 'FY24', hiringRate: 429416 },
  { name: 'FY25', hiringRate: 417859 },
];

export const hiringData5 = [
  // Sona Comstar
  { name: 'FY21', hiringRate: 3143 },
  { name: 'FY22', hiringRate: 3555 },
  { name: 'FY23', hiringRate: 4064 },
  { name: 'FY24', hiringRate: 4674 },
  { name: 'FY25', hiringRate: 5019 },
];

export const hiringData6 = [
  // Uno Minda
  { name: 'Jan', hiringRate: 1.1 },
  { name: 'Feb', hiringRate: 1.0 },
  { name: 'Mar', hiringRate: 1.2 },
  { name: 'Apr', hiringRate: 0.9 },
  { name: 'May', hiringRate: 1.0 },
  { name: 'Jun', hiringRate: 1.2 },
  { name: 'Jul', hiringRate: 1.1 },
  { name: 'Aug', hiringRate: 1.0 },
  { name: 'Sep', hiringRate: 1.2 },
];

export const hiringData7 = [
  // Furukawa Minda
  { name: 'Jan', hiringRate: 1.2 },
  { name: 'Feb', hiringRate: 1.1 },
  { name: 'Mar', hiringRate: 1.3 },
  { name: 'Apr', hiringRate: 1.0 },
  { name: 'May', hiringRate: 0.8 },
  { name: 'Jun', hiringRate: 1.1 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 1.2 },
  { name: 'Sep', hiringRate: 1.1 },
];

export const hiringData8 = [
  // Varroc
  { name: 'Jan', hiringRate: 0.8 },
  { name: 'Feb', hiringRate: 0.9 },
  { name: 'Mar', hiringRate: 1.1 },
  { name: 'Apr', hiringRate: 1.0 },
  { name: 'May', hiringRate: 0.9 },
  { name: 'Jun', hiringRate: 1.2 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 1.1 },
  { name: 'Sep', hiringRate: 1.2 },
];

export const hiringData9 = [
  // Lumax
  { name: 'Jan', hiringRate: 1.0 },
  { name: 'Feb', hiringRate: 0.9 },
  { name: 'Mar', hiringRate: 1.1 },
  { name: 'Apr', hiringRate: 1.0 },
  { name: 'May', hiringRate: 0.8 },
  { name: 'Jun', hiringRate: 1.1 },
  { name: 'Jul', hiringRate: 1.0 },
  { name: 'Aug', hiringRate: 1.0 },
  { name: 'Sep', hiringRate: 1.3 },
];

export const hiringData10 = [
  // Lumax
  { name: 'Jan', hiringRate: 150 },
  { name: 'Feb', hiringRate: 160 },
  { name: 'Mar', hiringRate: 170 },
  { name: 'Apr', hiringRate: 180 },
  { name: 'May', hiringRate: 200 },
  { name: 'Jun', hiringRate: 220 },
  { name: 'Jul', hiringRate: 210 },
  { name: 'Aug', hiringRate: 200 },
  { name: 'Sep', hiringRate: 190 },
  { name: 'Oct', hiringRate: 180 },
  { name: 'Nov', hiringRate: 170 },
];

export const hiringData11 = [
  // Lumax
  { name: 'Jan', hiringRate: 120 },
  { name: 'Feb', hiringRate: 110 },
  { name: 'Mar', hiringRate: 130 },
  { name: 'Apr', hiringRate: 140 },
  { name: 'May', hiringRate: 150 },
  { name: 'Jun', hiringRate: 160 },
  { name: 'Jul', hiringRate: 155 },
  { name: 'Aug', hiringRate: 150 },
  { name: 'Sep', hiringRate: 140 },
  { name: 'Oct', hiringRate: 130 },
  { name: 'Nov', hiringRate: 120 },
];

export const hiringData12 = [
  // Lumax
  { name: 'Jan', hiringRate: 30 },
  { name: 'Feb', hiringRate: 28 },
  { name: 'Mar', hiringRate: 35 },
  { name: 'Apr', hiringRate: 36 },
  { name: 'May', hiringRate: 40 },
  { name: 'Jun', hiringRate: 42 },
  { name: 'Jul', hiringRate: 41 },
  { name: 'Aug', hiringRate: 40 },
  { name: 'Sep', hiringRate: 38 },
  { name: 'Oct', hiringRate: 36 },
  { name: 'Nov', hiringRate: 34 },
];

export const hiringData13 = [
  // Lumax
  { name: 'Jan', hiringRate: 40 },
  { name: 'Feb', hiringRate: 42 },
  { name: 'Mar', hiringRate: 45 },
  { name: 'Apr', hiringRate: 47 },
  { name: 'May', hiringRate: 50 },
  { name: 'Jun', hiringRate: 52 },
  { name: 'Jul', hiringRate: 53 },
  { name: 'Aug', hiringRate: 50 },
  { name: 'Sep', hiringRate: 48 },
  { name: 'Oct', hiringRate: 46 },
  { name: 'Nov', hiringRate: 44 },
];

export const hiringData14 = [
  // Lumax
  { name: 'Jan', hiringRate: 700 },
  { name: 'Feb', hiringRate: 680 },
  { name: 'Mar', hiringRate: 720 },
  { name: 'Apr', hiringRate: 740 },
  { name: 'May', hiringRate: 760 },
  { name: 'Jun', hiringRate: 800 },
  { name: 'Jul', hiringRate: 790 },
  { name: 'Aug', hiringRate: 780 },
  { name: 'Sep', hiringRate: 760 },
  { name: 'Oct', hiringRate: 740 },
  { name: 'Nov', hiringRate: 720 },
];

export const hiringData15 = [
  // Lumax
  { name: 'Jan', hiringRate: 400 },
  { name: 'Feb', hiringRate: 380 },
  { name: 'Mar', hiringRate: 420 },
  { name: 'Apr', hiringRate: 430 },
  { name: 'May', hiringRate: 450 },
  { name: 'Jun', hiringRate: 470 },
  { name: 'Jul', hiringRate: 460 },
  { name: 'Aug', hiringRate: 450 },
  { name: 'Sep', hiringRate: 440 },
  { name: 'Oct', hiringRate: 420 },
  { name: 'Nov', hiringRate: 400 },
];

export const hiringData16 = [
  // Lumax
  { name: 'Jan', hiringRate: 900 },
  { name: 'Feb', hiringRate: 850 },
  { name: 'Mar', hiringRate: 920 },
  { name: 'Apr', hiringRate: 940 },
  { name: 'May', hiringRate: 980 },
  { name: 'Jun', hiringRate: 1020 },
  { name: 'Jul', hiringRate: 1000 },
  { name: 'Aug', hiringRate: 980 },
  { name: 'Sep', hiringRate: 960 },
  { name: 'Oct', hiringRate: 940 },
  { name: 'Nov', hiringRate: 920 },
];

export const hiringData17 = [
  // Lumax
  { name: 'Jan', hiringRate: 60 },
  { name: 'Feb', hiringRate: 55 },
  { name: 'Mar', hiringRate: 65 },
  { name: 'Apr', hiringRate: 68 },
  { name: 'May', hiringRate: 70 },
  { name: 'Jun', hiringRate: 75 },
  { name: 'Jul', hiringRate: 72 },
  { name: 'Aug', hiringRate: 70 },
  { name: 'Sep', hiringRate: 68 },
  { name: 'Oct', hiringRate: 66 },
  { name: 'Nov', hiringRate: 64 },
];

export const hiringData18 = [
  // Lumax
  { name: 'Jan', hiringRate: 220 },
  { name: 'Feb', hiringRate: 210 },
  { name: 'Mar', hiringRate: 230 },
  { name: 'Apr', hiringRate: 240 },
  { name: 'May', hiringRate: 250 },
  { name: 'Jun', hiringRate: 260 },
  { name: 'Jul', hiringRate: 255 },
  { name: 'Aug', hiringRate: 250 },
  { name: 'Sep', hiringRate: 245 },
  { name: 'Oct', hiringRate: 235 },
  { name: 'Nov', hiringRate: 225 },
];

export const hiringData19 = [
  // Lumax
  { name: 'Jan', hiringRate: 420 },
  { name: 'Feb', hiringRate: 400 },
  { name: 'Mar', hiringRate: 440 },
  { name: 'Apr', hiringRate: 460 },
  { name: 'May', hiringRate: 480 },
  { name: 'Jun', hiringRate: 500 },
  { name: 'Jul', hiringRate: 490 },
  { name: 'Aug', hiringRate: 480 },
  { name: 'Sep', hiringRate: 470 },
  { name: 'Oct', hiringRate: 450 },
  { name: 'Nov', hiringRate: 430 },
];
const formatNumberWithCommas = (value: number): string => {
  return value.toLocaleString('en-US');
};

const CustomTooltip = ({ active, payload, label, companyName }: any) => {
  if (active && payload && payload.length) {
    const isManpowerCompany =
      companyName && (companyName.includes('Bosch') || companyName.includes('Sona Comstar'));

    const isHiringCompany =
      companyName &&
      (companyName.includes('Hindustan') ||
        companyName.includes('ReNew') ||
        companyName.includes('Greenko') ||
        companyName.includes('Pidilite') ||
        companyName.includes('Lodha') ||
        companyName.includes('Shapoorji') ||
        companyName.includes('Tata Consultancy Services') ||
        companyName.includes('TVS Logistics') ||
        companyName.includes('Hiranandani'));

    const formatValue = (value: number) => {
      if (isManpowerCompany) {
        return `${formatNumberWithCommas(value)}`;
      }
      if (isHiringCompany) {
        return `${formatNumberWithCommas(value)}`;
      }
      return `${value}%`;
    };

    const valueName = isManpowerCompany
      ? 'Total Manpower'
      : isHiringCompany
        ? 'Total Hiring'
        : 'Hiring Rate';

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

const Hiring = ({ data = defaultHiringData, companyName }: HiringProps) => {
  const isManpowerCompany =
    companyName && (companyName.includes('Bosch') || companyName.includes('Sona Comstar'));

  const isHiringCompany =
    companyName &&
    (companyName.includes('Hindustan') ||
      companyName.includes('ReNew') ||
      companyName.includes('Greenko') ||
      companyName.includes('Pidilite') ||
      companyName.includes('Lodha') ||
      companyName.includes('Shapoorji') ||
      companyName.includes('Tata Consultancy Services') ||
      companyName.includes('TVS Logistics') ||
      companyName.includes('Hiranandani'));

  const maxValue = Math.max(...data.map((item) => item.hiringRate));
  const yAxisMax = isManpowerCompany ? Math.ceil(maxValue * 1.1) : Math.ceil(maxValue * 1.2);

  const formatYAxisTick = (value: number): string => {
    if (isManpowerCompany) {
      return `${formatNumberWithCommas(value)}`;
    }
    if (isHiringCompany) {
      return `${formatNumberWithCommas(value)}`;
    }
    return `${value}%`;
  };

  const lineName = isManpowerCompany
    ? 'Total Manpower'
    : isHiringCompany
      ? 'Total Hiring'
      : 'Hiring Rate';

  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-3 sm:px-4">
        <h2 className="text-lg font-bold text-primary-dark">
          {companyName ? `${lineName}` : 'Hiring Rate'}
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

export default Hiring;
