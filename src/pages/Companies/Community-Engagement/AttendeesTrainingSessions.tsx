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

export const defaultAttendeesData = [
  { name: 'Jan', hiringRate: 520 },
  { name: 'Feb', hiringRate: 610 },
  { name: 'Mar', hiringRate: 580 },
  { name: 'Apr', hiringRate: 640 },
  { name: 'May', hiringRate: 590 },
  { name: 'Jun', hiringRate: 670 },
  { name: 'Jul', hiringRate: 710 },
  { name: 'Aug', hiringRate: 690 },
  { name: 'Sep', hiringRate: 720 },
];

export const attendeesData1 = [
  // Yazaki
  { name: 'Jan', hiringRate: 460 },
  { name: 'Feb', hiringRate: 480 },
  { name: 'Mar', hiringRate: 510 },
  { name: 'Apr', hiringRate: 530 },
  { name: 'May', hiringRate: 490 },
  { name: 'Jun', hiringRate: 560 },
  { name: 'Jul', hiringRate: 600 },
  { name: 'Aug', hiringRate: 590 },
  { name: 'Sep', hiringRate: 610 },
];

export const attendeesData2 = [
  // LEONI India
  { name: 'Jan', hiringRate: 410 },
  { name: 'Feb', hiringRate: 430 },
  { name: 'Mar', hiringRate: 470 },
  { name: 'Apr', hiringRate: 490 },
  { name: 'May', hiringRate: 450 },
  { name: 'Jun', hiringRate: 510 },
  { name: 'Jul', hiringRate: 530 },
  { name: 'Aug', hiringRate: 520 },
  { name: 'Sep', hiringRate: 550 },
];

export const attendeesData3 = [
  // Aptiv
  { name: 'Jan', hiringRate: 500 },
  { name: 'Feb', hiringRate: 520 },
  { name: 'Mar', hiringRate: 540 },
  { name: 'Apr', hiringRate: 560 },
  { name: 'May', hiringRate: 530 },
  { name: 'Jun', hiringRate: 590 },
  { name: 'Jul', hiringRate: 620 },
  { name: 'Aug', hiringRate: 600 },
  { name: 'Sep', hiringRate: 640 },
];

export const attendeesData4 = [
  // Bosch
  { name: 'FY21', hiringRate: 100 },
  { name: 'FY22', hiringRate: 100 },
  { name: 'FY23', hiringRate: 100 },
  { name: 'FY24', hiringRate: 100 },
  { name: 'FY25', hiringRate: 100 },
];

export const attendeesData5 = [
  // Sona Comstar
  { name: 'FY21', hiringRate: 100 },
  { name: 'FY22', hiringRate: 82 },
  { name: 'FY23', hiringRate: 90 },
  { name: 'FY24', hiringRate: 100 },
  { name: 'FY25', hiringRate: 100 },
];

export const attendeesData6 = [
  // Uno Minda
  { name: 'Jan', hiringRate: 550 },
  { name: 'Feb', hiringRate: 570 },
  { name: 'Mar', hiringRate: 600 },
  { name: 'Apr', hiringRate: 620 },
  { name: 'May', hiringRate: 590 },
  { name: 'Jun', hiringRate: 650 },
  { name: 'Jul', hiringRate: 690 },
  { name: 'Aug', hiringRate: 670 },
  { name: 'Sep', hiringRate: 710 },
];

export const attendeesData7 = [
  // Furukawa Minda
  { name: 'Jan', hiringRate: 330 },
  { name: 'Feb', hiringRate: 350 },
  { name: 'Mar', hiringRate: 380 },
  { name: 'Apr', hiringRate: 400 },
  { name: 'May', hiringRate: 370 },
  { name: 'Jun', hiringRate: 420 },
  { name: 'Jul', hiringRate: 450 },
  { name: 'Aug', hiringRate: 440 },
  { name: 'Sep', hiringRate: 470 },
];

export const attendeesData8 = [
  // Varroc
  { name: 'Jan', hiringRate: 480 },
  { name: 'Feb', hiringRate: 510 },
  { name: 'Mar', hiringRate: 540 },
  { name: 'Apr', hiringRate: 560 },
  { name: 'May', hiringRate: 530 },
  { name: 'Jun', hiringRate: 590 },
  { name: 'Jul', hiringRate: 610 },
  { name: 'Aug', hiringRate: 600 },
  { name: 'Sep', hiringRate: 640 },
];

export const attendeesData9 = [
  // Lumax
  { name: 'Jan', hiringRate: 390 },
  { name: 'Feb', hiringRate: 410 },
  { name: 'Mar', hiringRate: 430 },
  { name: 'Apr', hiringRate: 450 },
  { name: 'May', hiringRate: 420 },
  { name: 'Jun', hiringRate: 480 },
  { name: 'Jul', hiringRate: 500 },
  { name: 'Aug', hiringRate: 490 },
  { name: 'Sep', hiringRate: 520 },
];

export const attendeesData10 = [
  // Lumax
  { name: 'Jan', hiringRate: 420 },
  { name: 'Feb', hiringRate: 380 },
  { name: 'Mar', hiringRate: 450 },
  { name: 'Apr', hiringRate: 470 },
  { name: 'May', hiringRate: 520 },
  { name: 'Jun', hiringRate: 560 },
  { name: 'Jul', hiringRate: 600 },
  { name: 'Aug', hiringRate: 580 },
  { name: 'Sep', hiringRate: 540 },
  { name: 'Oct', hiringRate: 500 },
  { name: 'Nov', hiringRate: 460 },
];

export const attendeesData11 = [
  // Lumax
  { name: 'Jan', hiringRate: 320 },
  { name: 'Feb', hiringRate: 300 },
  { name: 'Mar', hiringRate: 340 },
  { name: 'Apr', hiringRate: 360 },
  { name: 'May', hiringRate: 380 },
  { name: 'Jun', hiringRate: 400 },
  { name: 'Jul', hiringRate: 430 },
  { name: 'Aug', hiringRate: 420 },
  { name: 'Sep', hiringRate: 390 },
  { name: 'Oct', hiringRate: 370 },
  { name: 'Nov', hiringRate: 350 },
];

export const attendeesData12 = [
  // Lumax
  { name: 'Jan', hiringRate: 140 },
  { name: 'Feb', hiringRate: 130 },
  { name: 'Mar', hiringRate: 150 },
  { name: 'Apr', hiringRate: 160 },
  { name: 'May', hiringRate: 170 },
  { name: 'Jun', hiringRate: 180 },
  { name: 'Jul', hiringRate: 190 },
  { name: 'Aug', hiringRate: 185 },
  { name: 'Sep', hiringRate: 175 },
  { name: 'Oct', hiringRate: 165 },
  { name: 'Nov', hiringRate: 155 },
];

export const attendeesData13 = [
  // Lumax
  { name: 'Jan', hiringRate: 110 },
  { name: 'Feb', hiringRate: 100 },
  { name: 'Mar', hiringRate: 120 },
  { name: 'Apr', hiringRate: 125 },
  { name: 'May', hiringRate: 130 },
  { name: 'Jun', hiringRate: 135 },
  { name: 'Jul', hiringRate: 140 },
  { name: 'Aug', hiringRate: 138 },
  { name: 'Sep', hiringRate: 132 },
  { name: 'Oct', hiringRate: 128 },
  { name: 'Nov', hiringRate: 122 },
];

export const attendeesData14 = [
  // Lumax
  { name: 'Jan', hiringRate: 900 },
  { name: 'Feb', hiringRate: 850 },
  { name: 'Mar', hiringRate: 920 },
  { name: 'Apr', hiringRate: 960 },
  { name: 'May', hiringRate: 1000 },
  { name: 'Jun', hiringRate: 1040 },
  { name: 'Jul', hiringRate: 1080 },
  { name: 'Aug', hiringRate: 1050 },
  { name: 'Sep', hiringRate: 1010 },
  { name: 'Oct', hiringRate: 980 },
  { name: 'Nov', hiringRate: 940 },
];

export const attendeesData15 = [
  // Lumax
  { name: 'Jan', hiringRate: 800 },
  { name: 'Feb', hiringRate: 760 },
  { name: 'Mar', hiringRate: 820 },
  { name: 'Apr', hiringRate: 840 },
  { name: 'May', hiringRate: 880 },
  { name: 'Jun', hiringRate: 900 },
  { name: 'Jul', hiringRate: 920 },
  { name: 'Aug', hiringRate: 910 },
  { name: 'Sep', hiringRate: 890 },
  { name: 'Oct', hiringRate: 860 },
  { name: 'Nov', hiringRate: 830 },
];

export const attendeesData16 = [
  // Lumax
  { name: 'Jan', hiringRate: 2500 },
  { name: 'Feb', hiringRate: 2400 },
  { name: 'Mar', hiringRate: 2600 },
  { name: 'Apr', hiringRate: 2700 },
  { name: 'May', hiringRate: 2800 },
  { name: 'Jun', hiringRate: 2900 },
  { name: 'Jul', hiringRate: 3000 },
  { name: 'Aug', hiringRate: 2950 },
  { name: 'Sep', hiringRate: 2850 },
  { name: 'Oct', hiringRate: 2750 },
  { name: 'Nov', hiringRate: 2650 },
];

export const attendeesData17 = [
  // Lumax
  { name: 'Jan', hiringRate: 60 },
  { name: 'Feb', hiringRate: 55 },
  { name: 'Mar', hiringRate: 70 },
  { name: 'Apr', hiringRate: 75 },
  { name: 'May', hiringRate: 80 },
  { name: 'Jun', hiringRate: 85 },
  { name: 'Jul', hiringRate: 90 },
  { name: 'Aug', hiringRate: 88 },
  { name: 'Sep', hiringRate: 82 },
  { name: 'Oct', hiringRate: 78 },
  { name: 'Nov', hiringRate: 72 },
];

export const attendeesData18 = [
  // Lumax
  { name: 'Jan', hiringRate: 280 },
  { name: 'Feb', hiringRate: 260 },
  { name: 'Mar', hiringRate: 300 },
  { name: 'Apr', hiringRate: 320 },
  { name: 'May', hiringRate: 340 },
  { name: 'Jun', hiringRate: 360 },
  { name: 'Jul', hiringRate: 380 },
  { name: 'Aug', hiringRate: 370 },
  { name: 'Sep', hiringRate: 350 },
  { name: 'Oct', hiringRate: 330 },
  { name: 'Nov', hiringRate: 310 },
];

export const attendeesData19 = [
  // Lumax
  { name: 'Jan', hiringRate: 600 },
  { name: 'Feb', hiringRate: 560 },
  { name: 'Mar', hiringRate: 620 },
  { name: 'Apr', hiringRate: 640 },
  { name: 'May', hiringRate: 680 },
  { name: 'Jun', hiringRate: 700 },
  { name: 'Jul', hiringRate: 730 },
  { name: 'Aug', hiringRate: 720 },
  { name: 'Sep', hiringRate: 690 },
  { name: 'Oct', hiringRate: 660 },
  { name: 'Nov', hiringRate: 640 },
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
        return `${value}%`;
      }
      return formatNumberWithCommas(value);
    };

    const valueName = isTrainingCoverageCompany ? 'Training Coverage' : 'Attendees';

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

const AttendeesTrainingSessions = ({ data = defaultAttendeesData, companyName }: HiringProps) => {
  const isTrainingCoverageCompany =
    companyName && (companyName.includes('Bosch') || companyName.includes('Sona Comstar'));

  const maxValue = Math.max(...data.map((item) => item.hiringRate));
  const yAxisMax = isTrainingCoverageCompany
    ? 100 // For training coverage, max is always 100%
    : Math.ceil(maxValue * 1.2);

  const formatYAxisTick = (value: number): string => {
    if (isTrainingCoverageCompany) {
      return `${value}%`;
    }
    return formatNumberWithCommas(value);
  };

  const lineName = isTrainingCoverageCompany ? 'Training Coverage' : 'Attendees';

  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-3 sm:px-4">
        <h2 className="text-lg font-bold text-primary-dark">
          {companyName
            ? `${companyName} - ${isTrainingCoverageCompany ? 'Training Coverage' : 'Training Attendees'}`
            : 'Training Attendees'}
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

export default AttendeesTrainingSessions;
