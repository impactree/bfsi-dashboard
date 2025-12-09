import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/common/Header';
import Button from '../../components/ui/Button';
import CircleProgressBar from '../../components/ui/CircleProgressBar';
import Chart from '../../components/ui/Chart';
import Line from '../../components/ui/Line';
import List from '../../components/ui/List';
import EmissionsSummaryTable from './components/EmissionsSummaryTable';
import EditText from '../../components/ui/EditText';
// import Select from '../../components/ui/Select';
import ComplianceStatusCard from './components/ComplianceStatusCard';
import ReductionTargetsCard from './components/ReductionTargetsCard';
import EmissionsTrajectory from './components/EmissionsTrajectory';
import dynamic from 'next/dynamic';
import Select from '../../components/ui/Select';
import EmissionsKPICard from './components/EmissionsKPICard';
import PerformingCompanyCard from '../../components/ui/PerformingCompanyCard';
import IndustriesList from './components/IndustriesList';
import ExposureCard from '../../components/ui/cards/ExposureCard';
import RatingsCard from '../../components/ui/cards/RatingsCard';
import MetricsCardWithUnit from '../../components/ui/cards/MetricsCardWithUnit';
import Icon from '../../components/ui/AppIcon';
import { useCurrency } from '../../context/CurrencyContext';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const PortfolioClimateRisk = () => {
  const { currency: selectedCurrency } = useCurrency();
  const [selectedPeriod, setSelectedPeriod] = useState('All Time');
  const [timeButtons, setTimeButtons] = useState([
    { label: '3 Months', active: false },
    { label: '6 Months', active: false },
    { label: '1 Year', active: false },
    { label: 'All Time', active: true },
  ]);

  const [scatterChartOptions, setScatterChartOptions] = useState<any>({});
  const [scatterChartSeries, setScatterChartSeries] = useState<any[]>([]);
  const [financedEmissionsOptions, setFinancedEmissionsOptions] = useState<any>({});
  const [financedEmissionsSeries, setFinancedEmissionsSeries] = useState<any[]>([]);

  const [selectedPortfolio, setSelectedPortfolio] = useState('global');
  const [selectedDateRange, setSelectedDateRange] = useState('yearly');
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const portfolioOptions = [
    { value: 'global', label: 'Global Portfolio' },
    { value: 'north-america', label: 'North America' },
    { value: 'europe', label: 'Europe' },
    { value: 'asia-pacific', label: 'Asia Pacific' },
    { value: 'emerging-markets', label: 'Emerging Markets' },
  ];

  const dateRangeOptions = [
    { value: 'monthly', label: 'Monthly View' },
    { value: 'quarterly', label: 'Quarterly View' },
    { value: 'yearly', label: 'Yearly View' },
  ];

  // Generate time period data based on selected currency
  const getTimePeriodData = () => ({
    '3 Months': {
      kpiData: [
        {
          title: 'Total Financed Emissions',
          value: '2,85,000',
          unit: 'tCO₂e',
          change: 13,
          changeType: 'positive',
          icon: 'Zap',
          trend: [65, 70, 68, 62, 58, 55, 52],
        },
        {
          title: 'Emissions Intensity',
          value: selectedCurrency === 'INR' ? '18.2' : '151.1',
          unit: selectedCurrency === 'INR' ? 'tCO₂e/₹ Cr' : 'tCO₂e/₹ M$',
          change: 10.3,
          changeType: 'positive',
          icon: 'TrendingDown',
          trend: [45, 48, 46, 42, 38, 35, 32],
        },
        {
          title: 'Reduction Progress',
          value: '3.4',
          unit: '%',
          change: 7.2,
          changeType: 'positive',
          icon: 'Target',
          trend: [25, 28, 30, 32, 35, 38, 42],
        },
        {
          title: 'Compliance Score',
          value: '71',
          unit: '%',
          change: 3.4,
          changeType: 'positive',
          icon: 'Shield',
          trend: [75, 78, 80, 82, 84, 86, 87],
        },
      ],
      portfolioExposure: {
        percentage: '19%',
        // prefixUnit: '$',
        prefixUnit: selectedCurrency === 'INR' ? '₹' : '$',
        value: selectedCurrency === 'INR' ? '1,250' : '138',
        suffixUnit: selectedCurrency === 'INR' ? 'Cr' : 'Million',
        title: 'Total Portfolio Exposure',
      },
      ratingsCard: {
        percentage: '15%',
        title: 'Portfolio ESG Rating',
        value: '63%',
      },
      pchiValue: 34,
      portfolioScopes: [
        {
          title: 'Total Portfolio Scope 1',
          value: '22,500',
          unit: 't CO2e',
          change: '8%',
          isPositive: true,
        },
        {
          title: 'Total Portfolio Scope 2',
          value: '38,400',
          unit: 't CO2e',
          change: '12%',
          isPositive: false,
        },
        {
          title: 'Total Portfolio Scope 3',
          value: '2,24,000',
          unit: 't CO2e',
          change: '14%',
          isPositive: true,
        },
      ],
      portfolioOthers: [
        {
          title: 'Portfolio LTIFR',
          value: '0.38',
          unit: '',
          change: '20%',
          isPositive: false,
        },
        {
          title: 'Active Legal Cases in your Portfolio',
          value: '18',
          unit: '',
          change: '8.5%',
          isPositive: false,
        },
      ],
      esgRatings: [
        {
          percentage: '61%',
          title: 'Portfolio Environment Rating',
          color: '#4ade80',
          icon: '/images/img_group_1000003546.svg',
        },
        {
          percentage: '64%',
          title: 'Portfolio Social Rating',
          color: '#38bdf8',
          icon: '/images/img_group_1000003546_light_blue_a200.svg',
        },
        {
          percentage: '60%',
          title: 'Portfolio Governance Rating',
          color: '#f59e0b',
          icon: '/images/img_group_1000003546_amber_a700.svg',
        },
      ],
    },
    '6 Months': {
      kpiData: [
        {
          title: 'Total Financed Emissions',
          value: '5,72,000',
          unit: 'tCO₂e',
          change: -7.5,
          changeType: 'positive',
          icon: 'Zap',
          trend: [65, 70, 68, 62, 58, 55, 52],
        },
        {
          title: 'Emissions Intensity',
          // value: '18.6',
          // unit: 'tCO₂e/₹ Cr',
          value: selectedCurrency === 'INR' ? '18.6' : '154.4',
          unit: selectedCurrency === 'INR' ? 'tCO₂e/₹ Cr' : 'tCO₂e/₹ M$',
          change: -9.3,
          changeType: 'positive',
          icon: 'TrendingDown',
          trend: [45, 48, 46, 42, 38, 35, 32],
        },
        {
          title: 'Reduction Progress',
          value: '6.2',
          unit: '%',
          change: 5.4,
          changeType: 'positive',
          icon: 'Target',
          trend: [25, 28, 30, 32, 35, 38, 42],
        },
        {
          title: 'Compliance Score',
          value: '73',
          unit: '%',
          change: 2.1,
          changeType: 'positive',
          icon: 'Shield',
          trend: [75, 78, 80, 82, 84, 86, 87],
        },
      ],
      portfolioExposure: {
        percentage: '21%',
        prefixUnit: selectedCurrency === 'INR' ? '₹' : '$',
        value: selectedCurrency === 'INR' ? '12,430' : '1,381',
        suffixUnit: selectedCurrency === 'INR' ? 'Cr' : 'Million',
        title: 'Total Portfolio Exposure',
      },
      ratingsCard: {
        percentage: '64%',
        title: 'Portfolio ESG Rating',
        value: '70%',
      },
      pchiValue: 35,
      portfolioScopes: [
        {
          title: 'Total Portfolio Scope 1',
          value: '44,200',
          unit: 't CO2e',
          change: '12%',
          isPositive: true,
        },
        {
          title: 'Total Portfolio Scope 2',
          value: '77,900',
          unit: 't CO2e',
          change: '3%',
          isPositive: false,
        },
        {
          title: 'Total Portfolio Scope 3',
          value: '4,50,000',
          unit: 't CO2e',
          change: '6%',
          isPositive: true,
        },
      ],
      portfolioOthers: [
        {
          title: 'Portfolio LTIFR',
          value: '0.4',
          unit: '',
          change: '15%',
          isPositive: false,
        },
        {
          title: 'Active Legal Cases in your Portfolio',
          value: '27',
          unit: '',
          change: '4%',
          isPositive: false,
        },
      ],
      esgRatings: [
        {
          percentage: '63%',
          title: 'Portfolio Environment Rating',
          color: '#4ade80',
          icon: '/images/img_group_1000003546.svg',
        },
        {
          percentage: '65%',
          title: 'Portfolio Social Rating',
          color: '#38bdf8',
          icon: '/images/img_group_1000003546_light_blue_a200.svg',
        },
        {
          percentage: '61%',
          title: 'Portfolio Governance Rating',
          color: '#f59e0b',
          icon: '/images/img_group_1000003546_amber_a700.svg',
        },
      ],
    },
    '1 Year': {
      kpiData: [
        {
          title: 'Total Financed Emissions',
          value: '11,40,000',
          unit: 'tCO₂e',
          change: -11.5,
          changeType: 'positive',
          icon: 'Zap',
          trend: [65, 70, 68, 62, 58, 55, 52],
        },
        {
          title: 'Emissions Intensity',
          // value: '19.1',
          // unit: 'tCO₂e/₹ Cr',
          value: selectedCurrency === 'INR' ? '19.1' : '158.5',
          unit: selectedCurrency === 'INR' ? 'tCO₂e/₹ Cr' : 'tCO₂e/₹ M$',
          change: -7.3,
          changeType: 'positive',
          icon: 'TrendingDown',
          trend: [45, 48, 46, 42, 38, 35, 32],
        },
        {
          title: 'Reduction Progress',
          value: '12.5',
          unit: '%',
          change: 4.2,
          changeType: 'positive',
          icon: 'Target',
          trend: [25, 28, 30, 32, 35, 38, 42],
        },
        {
          title: 'Compliance Score',
          value: '76',
          unit: '%',
          change: 2.1,
          changeType: 'positive',
          icon: 'Shield',
          trend: [75, 78, 80, 82, 84, 86, 87],
        },
      ],
      portfolioExposure: {
        percentage: '13%',
        prefixUnit: selectedCurrency === 'INR' ? '₹' : '$',
        value: selectedCurrency === 'INR' ? '94,340' : '10,482',
        suffixUnit: selectedCurrency === 'INR' ? 'Cr' : 'Million',
        title: 'Total Portfolio Exposure',
      },
      ratingsCard: {
        percentage: '66%',
        title: 'Portfolio ESG Rating',
        value: '74%',
      },
      pchiValue: 29,
      portfolioScopes: [
        {
          title: 'Total Portfolio Scope 1',
          value: '89,000',
          unit: 't CO2e',
          change: '10%',
          isPositive: true,
        },
        {
          title: 'Total Portfolio Scope 2',
          value: '1,55,000',
          unit: 't CO2e',
          change: '12%',
          isPositive: false,
        },
        {
          title: 'Total Portfolio Scope 3',
          value: '8,96,000',
          unit: 't CO2e',
          change: '17%',
          isPositive: true,
        },
      ],
      portfolioOthers: [
        {
          title: 'Portfolio LTIFR',
          value: '0.44',
          unit: '',
          change: '18%',
          isPositive: false,
        },
        {
          title: 'Active Legal Cases in your Portfolio',
          value: '42',
          unit: '',
          change: '3.5%',
          isPositive: false,
        },
      ],
      esgRatings: [
        {
          percentage: '65%',
          title: 'Portfolio Environment Rating',
          color: '#4ade80',
          icon: '/images/img_group_1000003546.svg',
        },
        {
          percentage: '67%',
          title: 'Portfolio Social Rating',
          color: '#38bdf8',
          icon: '/images/img_group_1000003546_light_blue_a200.svg',
        },
        {
          percentage: '63%',
          title: 'Portfolio Governance Rating',
          color: '#f59e0b',
          icon: '/images/img_group_1000003546_amber_a700.svg',
        },
      ],
    },
    'All Time': {
      kpiData: [
        {
          title: 'Total Financed Emissions',
          value: '43,00,000',
          unit: 'tCO₂e',
          change: 14,
          changeType: 'positive',
          icon: 'Zap',
          trend: [65, 70, 68, 62, 58, 55, 52],
        },
        {
          title: 'Emissions Intensity',
          // value: '20.4',
          // unit: 'tCO₂e/₹ Cr',
          value: selectedCurrency === 'INR' ? '20.4' : '169.3',
          unit: selectedCurrency === 'INR' ? 'tCO₂e/₹ Cr' : 'tCO₂e/₹ M$',
          change: -6.4,
          changeType: 'positive',
          icon: 'TrendingDown',
          trend: [45, 48, 46, 42, 38, 35, 32],
        },
        {
          title: 'Reduction Progress',
          value: '18',
          unit: '%',
          change: 4.5,
          changeType: 'positive',
          icon: 'Target',
          trend: [25, 28, 30, 32, 35, 38, 42],
        },
        {
          title: 'Compliance Score',
          value: '78',
          unit: '%',
          change: 2.9,
          changeType: 'positive',
          icon: 'Shield',
          trend: [75, 78, 80, 82, 84, 86, 87],
        },
      ],
      portfolioExposure: {
        percentage: '13%',
        prefixUnit: selectedCurrency === 'INR' ? '₹' : '$',
        value: selectedCurrency === 'INR' ? '2,43,896' : '27,099',
        suffixUnit: selectedCurrency === 'INR' ? 'Cr' : 'Million',
        title: 'Total Portfolio Exposure',
      },
      ratingsCard: {
        percentage: '16%',
        title: 'Portfolio ESG Rating',
        value: '67%',
      },
      pchiValue: 27,
      portfolioScopes: [
        {
          title: 'Total Portfolio Scope 1',
          value: '3,40,000',
          unit: 't CO2e',
          change: '17%',
          isPositive: true,
        },
        {
          title: 'Total Portfolio Scope 2',
          value: '6,05,000',
          unit: 't CO2e',
          change: '23%',
          isPositive: false,
        },
        {
          title: 'Total Portfolio Scope 3',
          value: '33,50,000',
          unit: 't CO2e',
          change: '4%',
          isPositive: true,
        },
      ],
      portfolioOthers: [
        {
          title: 'Portfolio LTIFR',
          value: '0.47',
          unit: '',
          change: '20%',
          isPositive: false,
        },
        {
          title: 'Active Legal Cases in your Portfolio',
          value: '95',
          unit: '',
          change: '2.5%',
          isPositive: false,
        },
      ],
      esgRatings: [
        {
          percentage: '66%',
          title: 'Portfolio Environment Rating',
          color: '#4ade80',
          icon: '/images/img_group_1000003546.svg',
        },
        {
          percentage: '69%',
          title: 'Portfolio Social Rating',
          color: '#38bdf8',
          icon: '/images/img_group_1000003546_light_blue_a200.svg',
        },
        {
          percentage: '64%',
          title: 'Portfolio Governance Rating',
          color: '#f59e0b',
          icon: '/images/img_group_1000003546_amber_a700.svg',
        },
      ],
    },
  });

  const taskList: any = [
    {
      id: 1,
      taskName: 'Risk Score Alert — Tata Motors PV',
      taskDescription:
        'Transition Risk increased 12% due to EV recall incident & battery-safety investigation; Governance score downgraded.',
    },
    {
      id: 2,
      taskName: 'High Emissions Alert — Healthcare Global Enterprises',
      taskDescription:
        'Q2 energy consumption rose 9% YoY due to oncology equipment load, causing a spike in Scope 2 emissions.',
    },
    {
      id: 3,
      taskName: 'Data Gap — Sun Pharma',
      taskDescription: 'Missing FY24 Scope 3 upstream emissions from two supplier clusters.',
    },
    {
      id: 4,
      taskName: 'Task Due — Automotive Sector Review',
      taskDescription: 'Quarterly ESG & Transition Risk Review for Auto OEM borrowers.',
    },
    {
      id: 5,
      taskName: 'Compliance Check Required — Max Healthcare',
      taskDescription: 'Pending verification of NABH (hospital accreditation) renewal documents.',
    },
    {
      id: 6,
      taskName: 'Update Needed — Supply Chain Disclosures',
      taskDescription: 'Lupin Ltd has not submitted updated supplier environmental audits.',
    },
    {
      id: 7,
      taskName: 'Emissions Verification Pending — Mahindra & Mahindra',
      taskDescription: 'Awaiting third-party assurance for FY24 energy & GHG disclosures.',
    },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastRefresh(new Date());
      setIsRefreshing(false);
    }, 2000);
  };

  const formatTime = (date: any) => {
    return date?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  useEffect(() => {
    const interval = setInterval(
      () => {
        handleRefresh();
      },
      15 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const scatterOptions = {
      chart: {
        type: 'scatter',
        zoom: {
          enabled: true,
          type: 'xy',
        },
        toolbar: {
          show: false,
        },
        fontFamily: 'Inter, sans-serif',
      },
      colors: ['#8065B3'],
      xaxis: {
        tickAmount: 6,
        labels: {
          style: {
            fontSize: '10px',
            fontWeight: 500,
            colors: '#6B7280',
          },
        },
        title: {
          text: selectedCurrency === 'INR' ? 'Exposure (₹ Lakhs)' : 'Exposure ($ Millions)',
          style: {
            fontSize: '12px',
            fontWeight: 600,
            color: '#374151',
          },
        },
      },
      yaxis: {
        tickAmount: 5,
        min: 0,
        max: 100,
        labels: {
          formatter: function (val: any) {
            return val + '%';
          },
          style: {
            fontSize: '10px',
            fontWeight: 500,
            colors: '#6B7280',
          },
        },
        title: {
          text: 'Portfolio Climate Hazard Index (PCHI)',
          style: {
            fontSize: '12px',
            fontWeight: 600,
            color: '#374151',
          },
        },
      },
      grid: {
        borderColor: 'rgba(209, 213, 219, 0.5)',
        strokeDashArray: 5,
      },
      legend: {
        show: false,
      },
      markers: {
        size: 4,
        strokeWidth: 0,
        fillOpacity: 1,
        shape: 'circle',
      },
      tooltip: {
        enabled: true,
        custom: function ({ seriesIndex, dataPointIndex, w }: any) {
          const point = w.config.series[seriesIndex].data[dataPointIndex];
          const symbol = selectedCurrency === 'INR' ? '₹' : '$';
          const unit = selectedCurrency === 'INR' ? 'Lakhs' : 'Millions';
          return (
            '<div style="background:#fff; color:#1F2937; padding:10px; border-radius:8px; border:1px solid #E5E7EB;">' +
            '<div style="font-weight:600; font-size:12px; margin-bottom:5px;">' +
            point.company +
            '</div>' +
            '<div style="font-size:11px; color:#4B5563;">' +
            point.y +
            '% PCHI, ' +
            symbol +
            point.x.toLocaleString() +
            ' ' +
            unit +
            ' exposure' +
            '</div>' +
            '</div>'
          );
        },
      },
    };

    const scatterSeries = [
      {
        name: 'Portfolio Data',
        data:
          selectedCurrency === 'INR'
            ? [
                { x: 2401, y: 29.73, company: 'Motherson Sumi Wiring India Ltd. (MSWIL)' },
                { x: 1650, y: 27.55, company: 'Yazaki (Yazaki India)' },
                { x: 765, y: 32.09, company: 'LEONI India (LEONI Wiring Systems)' },
                { x: 749, y: 25.73, company: 'Aptiv Components India' },
                { x: 665, y: 35.09, company: 'Tata Motors Passenger Vehicles Ltd.' },
                { x: 12709, y: 22.09, company: 'Sona Comstar (Sona BLW / Sona Comstar)' },
                { x: 6799, y: 24.09, company: 'Uno Minda (Minda Corporation)' },
                { x: 6576, y: 20.09, company: 'Furukawa Minda Electric (FME)' },
                { x: 6496, y: 27.09, company: 'Varroc Engineering Limited' },
                { x: 6243, y: 25.09, company: 'Lumax Industries Limited (LIL)' },
                { x: 12450, y: 33, company: 'Hindustan Aeronautics Ltd. (HAL)' },
                { x: 18900, y: 20.5, company: 'ReNew Power' },
                { x: 21750, y: 22, company: 'Greenko Group' },
                { x: 9800, y: 14, company: 'Hindustan Unilever Ltd. (HUL)' },
                { x: 7450, y: 28.5, company: 'Pidilite Industries' },
                { x: 25900, y: 41, company: 'Lodha Group (Macrotech Developers)' },
                { x: 23400, y: 43, company: 'Shapoorji Pallonji Real Estate' },
                { x: 4750, y: 11.5, company: 'Tata Consultancy Services (TCS)' },
                { x: 6650, y: 31, company: 'TVS Logistics' },
                { x: 22350, y: 39, company: 'Hiranandani Group' },
              ]
            : [
                {
                  x: parseFloat((2401 / 900).toFixed(0)),
                  y: 29.73,
                  company: 'Motherson Sumi Wiring India Ltd. (MSWIL)',
                },
                {
                  x: parseFloat((1650 / 900).toFixed(0)),
                  y: 27.55,
                  company: 'Yazaki (Yazaki India)',
                },
                {
                  x: parseFloat((765 / 900).toFixed(0)),
                  y: 32.09,
                  company: 'LEONI India (LEONI Wiring Systems)',
                },
                {
                  x: parseFloat((749 / 900).toFixed(0)),
                  y: 25.73,
                  company: 'Aptiv Components India',
                },
                {
                  x: parseFloat((665 / 900).toFixed(0)),
                  y: 35.09,
                  company: 'Tata Motors Passenger Vehicles Ltd.',
                },
                {
                  x: parseFloat((12709 / 900).toFixed(0)),
                  y: 22.09,
                  company: 'Sona Comstar (Sona BLW / Sona Comstar)',
                },
                {
                  x: parseFloat((6799 / 900).toFixed(0)),
                  y: 24.09,
                  company: 'Uno Minda (Minda Corporation)',
                },
                {
                  x: parseFloat((6576 / 900).toFixed(0)),
                  y: 20.09,
                  company: 'Furukawa Minda Electric (FME)',
                },
                {
                  x: parseFloat((6496 / 900).toFixed(0)),
                  y: 27.09,
                  company: 'Varroc Engineering Limited',
                },
                {
                  x: parseFloat((6243 / 900).toFixed(0)),
                  y: 25.09,
                  company: 'Lumax Industries Limited (LIL)',
                },
                {
                  x: parseFloat((12450 / 900).toFixed(0)),
                  y: 33,
                  company: 'Hindustan Aeronautics Ltd. (HAL)',
                },
                {
                  x: parseFloat((18900 / 900).toFixed(0)),
                  y: 20.5,
                  company: 'ReNew Power',
                },
                {
                  x: parseFloat((21750 / 900).toFixed(0)),
                  y: 22,
                  company: 'Greenko Group',
                },
                {
                  x: parseFloat((9800 / 900).toFixed(0)),
                  y: 14,
                  company: 'Hindustan Unilever Ltd. (HUL)',
                },
                {
                  x: parseFloat((7450 / 900).toFixed(0)),
                  y: 28.5,
                  company: 'Pidilite Industries',
                },
                {
                  x: parseFloat((25900 / 900).toFixed(0)),
                  y: 41,
                  company: 'Lodha Group (Macrotech Developers)',
                },
                {
                  x: parseFloat((23400 / 900).toFixed(0)),
                  y: 43,
                  company: 'Shapoorji Pallonji Real Estate',
                },
                {
                  x: parseFloat((4750 / 900).toFixed(0)),
                  y: 11.5,
                  company: 'Tata Consultancy Services (TCS)',
                },
                {
                  x: parseFloat((6650 / 900).toFixed(0)),
                  y: 31,
                  company: 'TVS Logistics',
                },
                {
                  x: parseFloat((22350 / 900).toFixed(0)),
                  y: 39,
                  company: 'Hiranandani Group',
                },
              ],
      },
    ];

    const areaOptions = {
      chart: {
        type: 'area',
        height: 450,
        toolbar: {
          show: false,
        },
        fontFamily: 'Inter, sans-serif',
        zoom: {
          enabled: false,
        },
      },
      colors: ['#8065B3'],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'smooth',
        width: 2,
        colors: ['#8065B3'],
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.3,
          stops: [0, 90, 100],
        },
      },
      xaxis: {
        categories: ['2024', '2025', '2026', '2027', '2028', '2029'],
        labels: {
          style: {
            fontSize: '10px',
            fontWeight: 500,
            colors: '#6B7280',
          },
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        title: {
          text: 'Year',
          style: {
            fontSize: '12px',
            fontWeight: 600,
            color: '#374151',
          },
        },
      },
      yaxis: {
        min: 0,
        max: 100,
        tickAmount: 5,
        labels: {
          formatter: function (val: any) {
            return val + 'k' + 't CO₂e';
          },
          style: {
            fontSize: '10px',
            fontWeight: 500,
            colors: '#6B7280',
          },
        },
        title: {
          text: 'Financed Emissions',
          style: {
            fontSize: '12px',
            fontWeight: 600,
            color: '#374151',
          },
        },
      },
      grid: {
        borderColor: 'rgba(209, 213, 219, 0.5)',
        strokeDashArray: 3,
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          left: 10,
        },
      },
      tooltip: {
        custom: function ({ series, seriesIndex, dataPointIndex, w }: any) {
          const value = series[seriesIndex][dataPointIndex];
          const year = w.globals.labels[dataPointIndex];
          return (
            '<div class="apexcharts-tooltip" style="background-color: rgba(255, 255, 255, 0.95); ' +
            'color: #1F2937; padding: 8px; border-radius: 6px; border: 1px solid #E5E7EB; font-size: 12px;">' +
            '<div style="font-weight: 600; margin-bottom: 4px;">' +
            year +
            '</div>' +
            '<div>Financed Emissions: ' +
            value +
            'k t CO₂e</div>' +
            '</div>'
          );
        },
      },
      markers: {
        size: 0,
      },
    };

    const areaSeries = [
      {
        name: 'Financed Emissions',
        data: [60, 55, 52, 40, 28, 20],
      },
    ];

    setScatterChartOptions(scatterOptions);
    setScatterChartSeries(scatterSeries);
    setFinancedEmissionsOptions(areaOptions);
    setFinancedEmissionsSeries(areaSeries);
  }, [selectedCurrency]);

  const handleTimeButtonClick = (label: string) => {
    setSelectedPeriod(label);
    setTimeButtons(
      timeButtons.map((button) => ({
        ...button,
        active: button.label === label,
      }))
    );
  };

  //get current data based on this period
  const timePeriodData = getTimePeriodData();
  const currentData = timePeriodData[selectedPeriod as keyof typeof timePeriodData];
  const needleRotation = (currentData.pchiValue / 100) * 180 - 90;

  const top5Industries = {
    name: 'Top 5 Industries',
    list: [
      'IT & Technology Services',
      'Financial Services',
      'Healthcare Services',
      'Pharmaceutical Formulations',
      'Consumer Goods',
    ],
  };

  const bottom5Industries = {
    name: 'Bottom 5 Industries',
    list: [
      'Heavy Manufacturing / Metals & Mining',
      'Thermal Power & Fossil Fuels',
      'Automotive',
      'Chemical Manufacturing',
      'Logistics & Freight Transport',
    ],
  };

  const topCompany = {
    performanceCategory: 'Top Performing Company',
    avatar: '/images/companies/tcs_logo.png',
    name: 'Tata Consultancy Services (TCS)',
    sector: 'IT & Technology Services',
  };

  const bottomCompany = {
    performanceCategory: 'Lowest Performing Company',
    avatar: '/images/companies/tvs_scs_logo.png',
    name: 'TVS Logistics',
    sector: 'Logistics & Freight Transport',
  };

  const DiamondCounter = ({ color, value }: { color: string; value: number | string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(12,12)">
        <rect
          x="-9"
          y="-9"
          width="18"
          height="18"
          fill="none"
          stroke="#9CA3AF"
          strokeWidth="2"
          transform="rotate(45)"
          rx="2"
          ry="2"
        />
        <rect
          x="-5"
          y="-5"
          width="10"
          height="10"
          fill={color}
          transform="rotate(45)"
          rx="1"
          ry="1"
        />
      </g>
    </svg>
  );

  return (
    <>
      <Helmet>
        <title>Cockpit | BFSI</title>
        <meta
          name="description"
          content="Comprehensive climate risk assessment dashboard for investment portfolios. Monitor ESG ratings, emissions data, and climate hazard metrics for informed investment decisions."
        />
        <meta
          property="og:title"
          content="Portfolio Climate Risk Dashboard | ESG Analytics Platform"
        />
        <meta
          property="og:description"
          content="Comprehensive climate risk assessment dashboard for investment portfolios. Monitor ESG ratings, emissions data, and climate hazard metrics for informed investment decisions."
        />
      </Helmet>
      <main className="w-full" style={{ background: '#f8fafc' }}>
        <Header />
        <div
          className="bg-card border-b border-border shadow-elevation-1 px-8"
          style={{ background: 'white', marginTop: '70px' }}
        >
          <div className="w-100 mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Emissions Overview</h1>
                <p className="text-md text-muted-foreground mt-1">
                  Portfolio-wide carbon footprint monitoring and compliance tracking
                </p>
              </div>
              <div className="flex justify-end mb-0 sm:mb-8 lg:mb-0">
                <div className="flex bg-gray-200 rounded-xl overflow-hidden w-[380px] h-[30px] p-1">
                  {timeButtons.map((button, index) => (
                    <button
                      key={button.label}
                      className={`flex-1 flex items-center justify-center text-md font-semibold font-Inter text-center transition-all duration-200 ${
                        button.active
                          ? 'bg-primary-background text-text-white rounded-lg'
                          : 'bg-transparent text-text-secondary hover:bg-purple-200'
                      }`}
                      onClick={() => handleTimeButtonClick(button.label)}
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full px-8" style={{ background: '#f8fafc' }}>
          <div className="rounded-none p-3 sm:p-6 lg:p-3 mb-3 overflow-y-auto">
            <div className="w-full py-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-0">
                {currentData.kpiData?.map((kpi: any, index: any) => (
                  <EmissionsKPICard
                    key={index}
                    title={kpi?.title}
                    value={kpi?.value}
                    unit={kpi?.unit}
                    change={kpi?.change}
                    changeType={kpi?.changeType}
                    icon={kpi?.icon}
                    trend={kpi?.trend}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 lg:gap-3 mb-6 sm:mb-8 lg:mb-6">
              <div className="space-y-3 sm:space-y-6 lg:space-y-3">
                <List direction="row" className="gap-3 sm:gap-6 lg:gap-3">
                  <div
                    className="flex-1 bg-[#ecf2ff7f] border-l-[3px] border-purple-500 rounded-none p-2 sm:p-4 lg:p-2 bg-card rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
                    style={{ background: 'white' }}
                  >
                    <div className="flex justify-end items-center mb-2">
                      <img
                        src="/images/img_arrow_drop_up_red_500.svg"
                        alt="Increase"
                        className="w-3 h-3 mr-1"
                      />
                      <span className="text-xs sm:text-sm font-normal text-gray-600">15%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-2xl sm:text-3xl lg:text-3xl font-semibold text-gray-800 mb-0">
                          {currentData.pchiValue}%
                        </div>
                        <div className="text-xs sm:text-base font-medium text-gray-800">
                          Portfolio Climate Hazard Index (PCHI)
                        </div>
                      </div>

                      <div className="flex-shrink-0 ml-4">
                        <div className="relative w-20 h-12 sm:w-24 sm:h-14">
                          <svg
                            viewBox="0 0 100 50"
                            className="w-full h-full"
                            style={{ overflow: 'visible' }}
                          >
                            <path
                              d="M 15 45 A 35 35 0 0 1 35 15"
                              fill="none"
                              stroke="#22c55e"
                              strokeWidth="6"
                              strokeLinecap="round"
                            />

                            <path
                              d="M 35 15 A 35 35 0 0 1 65 15"
                              fill="none"
                              stroke="#eab308"
                              strokeWidth="6"
                              strokeLinecap="round"
                            />

                            <path
                              d="M 65 15 A 35 35 0 0 1 85 45"
                              fill="none"
                              stroke="#ef4444"
                              strokeWidth="6"
                              strokeLinecap="round"
                            />

                            <path
                              d="M 15 45 A 35 35 0 0 1 85 45"
                              fill="none"
                              stroke="#e5e7eb"
                              strokeWidth="2"
                            />

                            <circle cx="50" cy="45" r="3" fill="#374151" />

                            <line
                              x1="50"
                              y1="45"
                              x2="50"
                              y2="20"
                              stroke="#374151"
                              strokeWidth="2"
                              strokeLinecap="round"
                              transform={`rotate(${needleRotation} 50 45)`}
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ExposureCard cardData={currentData.portfolioExposure} />
                </List>

                <RatingsCard cardData={currentData.ratingsCard} />

                <div
                  className="bg-background-light rounded-xl p-3 sm:p-6 lg:p-5 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
                  style={{ background: 'white' }}
                >
                  <h3 className="text-md sm:text-lg font-bold text-primary-dark mb-4 sm:mb-6 lg:mb-4">
                    Climate Risk Exposure Matrix
                  </h3>
                  <div className="h-[300px]">
                    {typeof window !== 'undefined' && (
                      <ReactApexChart
                        options={scatterChartOptions}
                        series={scatterChartSeries}
                        type="scatter"
                        height="100%"
                      />
                    )}
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-text-secondary">
                    <span>Low Exposure / Low Risk</span>
                    <span>High Exposure / High Risk</span>
                  </div>
                </div>
                <EmissionsTrajectory />
              </div>

              <div className="space-y-3 sm:space-y-6 lg:space-y-3">
                <List direction="row" className="gap-2 sm:gap-4 lg:gap-2">
                  {currentData.portfolioScopes?.map((scope, index) => (
                    <div key={index} className="flex-1">
                      <div className="bg-background-light border border-border rounded-t-xl p-2 sm:p-4 lg:p-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs sm:text-md font-semibold text-text-primary">
                            {scope?.title}
                          </span>
                          <div className="flex items-center">
                            <img
                              src={
                                scope?.isPositive
                                  ? '/images/img_arrow_drop_up_red_500.svg'
                                  : '/images/img_arrow_drop_down_green_500.svg'
                              }
                              alt={scope?.isPositive ? 'Increase' : 'Decrease'}
                              className="w-3 h-3 mr-1"
                            />
                            <span className="text-sm font-normal text-text-dark">
                              {scope?.change}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-background-card border-l border-r border-b border-background-overlay rounded-b-xl p-2 sm:p-4 lg:p-5">
                        <div className="text-lg sm:text-2xl font-semibold text-text-primary text-center">
                          <span>{scope?.value} </span>
                          <span className="text-xs sm:text-base">{scope?.unit}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </List>

                <List direction="row" className="gap-2 sm:gap-4 lg:gap-2">
                  {currentData.portfolioOthers?.map((scope, index) => (
                    <div key={index} className="flex-1">
                      <div className="bg-background-light border border-border rounded-t-xl p-2 sm:p-4 lg:p-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs sm:text-md font-semibold text-text-primary">
                            {scope?.title}
                          </span>
                          <div className="flex items-center">
                            <img
                              src={
                                scope?.isPositive
                                  ? '/images/img_arrow_drop_up_red_500.svg'
                                  : '/images/img_arrow_drop_down_green_500.svg'
                              }
                              alt={scope?.isPositive ? 'Increase' : 'Decrease'}
                              className="w-3 h-3 mr-1"
                            />
                            <span className="text-sm font-normal text-text-dark">
                              {scope?.change}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-background-card border-l border-r border-b border-background-overlay rounded-b-xl p-2 sm:p-4 lg:p-5">
                        <div className="text-lg sm:text-2xl font-semibold text-text-primary text-center">
                          <span>{scope?.value} </span>
                          <span className="text-xs sm:text-base">{scope?.unit}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </List>

                <div className="bg-background-light border border-border rounded-xl p-3 sm:p-6 lg:p-3">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 lg:gap-3">
                    <div className="space-y-3 sm:space-y-6 lg:space-y-3">
                      <div
                        className="border-l-[3px] border-purple-500 rounded-none p-2 sm:p-4 lg:p-5"
                        style={{ background: 'white' }}
                      >
                        <div className="space-y-2 sm:space-y-4 lg:space-y-4">
                          {currentData.esgRatings?.map((rating, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 sm:gap-4 lg:gap-3 py-6 border-b border-border-light last:border-b-0"
                            >
                              <img
                                src={rating?.icon}
                                alt={rating?.title}
                                className="w-12 h-12 sm:w-14 sm:h-14"
                              />
                              <div className="flex-1">
                                <div className="text-lg sm:text-xl font-normal text-text-primary">
                                  {rating?.percentage}
                                </div>
                                <div className="text-sm sm:text-lg font-bold text-text-primary">
                                  {rating?.title}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex-1 bg-background-light rounded-xl p-3 sm:p-6 lg:p-5"
                      style={{ background: 'white' }}
                    >
                      <h3 className="text-md sm:text-lg font-bold text-primary-dark mb-4 sm:mb-6 lg:mb-4">
                        Financed Emissions
                      </h3>
                      <div className="h-[305px]">
                        {typeof window !== 'undefined' && (
                          <ReactApexChart
                            options={financedEmissionsOptions}
                            series={financedEmissionsSeries}
                            type="area"
                            height="100%"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <List direction="row" className="gap-2 sm:gap-4 lg:gap-2">
                  <div className="flex-1">
                    <ComplianceStatusCard />
                  </div>
                  <div className="flex-1">
                    <ReductionTargetsCard />
                  </div>
                </List>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 lg:gap-3">
              <div
                className="space-y-3 sm:space-y-6 lg:space-y-3"
                style={{ background: '#f1f6ff' }}
              >
                <div
                  className="w-full py-3 px-8 text-center text-md font-bold text-primary-dark bg-white"
                  style={{ background: 'white' }}
                >
                  Portfolio Risks & Opportunities
                </div>

                <List direction="row" className="gap-2 sm:gap-4 lg:gap-2">
                  <PerformingCompanyCard companyInfo={topCompany} />
                  <PerformingCompanyCard companyInfo={bottomCompany} />
                </List>

                <List direction="row" className="gap-2 sm:gap-4 lg:gap-2">
                  <IndustriesList industries={top5Industries} />
                  <IndustriesList industries={bottom5Industries} />
                </List>
              </div>

              <div
                className="space-y-3 sm:space-y-6 lg:space-y-3"
                style={{ background: '#f1f6ff' }}
              >
                <div
                  className="w-full py-3 px-8 text-center text-md font-bold text-primary-dark bg-white"
                  style={{ background: 'white' }}
                >
                  Action Hub
                </div>
                <div className="bg-background-light rounded-xl p-3 sm:p-6 lg:p-0">
                  <List direction="row" className="gap-3 sm:gap-4 lg:gap-3 mb-4">
                    <div
                      className="flex-1 flex flex-col sm:flex-row justify-between items-center bg-[#ecf2ff7f] border-l-[3px] border-purple-500 rounded-none p-3 sm:p-4 lg:p-3 bg-card rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
                      style={{ background: 'white' }}
                    >
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-text-primary">
                          Pending Items
                        </p>
                        <p
                          className="text-2xl sm:text-base font-semibold text-text-primary"
                          style={{ fontSize: '24px' }}
                        >
                          5
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <DiamondCounter color="#8065B3" value="0" />
                      </div>
                    </div>
                    <div
                      className="flex-1 flex flex-col sm:flex-row justify-between items-center bg-[#ecf2ff7f] border-l-[3px] border-purple-500 rounded-none p-3 sm:p-4 lg:p-3 bg-card rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
                      style={{ background: 'white' }}
                    >
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-text-primary">
                          Critical Points
                        </p>
                        <p
                          className="text-2xl sm:text-base font-semibold text-text-primary"
                          style={{ fontSize: '24px' }}
                        >
                          2
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <DiamondCounter color="#EF4444" value={3} />
                      </div>
                    </div>
                  </List>

                  <h3 className="text-md sm:text-lg font-bold text-primary-dark mb-4 sm:mb-6 lg:mb-2">
                    Task List
                  </h3>

                  <div
                    className="space-y-3 sm:space-y-6 lg:space-y-0 rounded-lg shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
                    style={{ height: 270, background: 'white', overflowY: 'auto' }}
                  >
                    {taskList?.map((task: any, index: number) => {
                      const isRedIcon = index < 2; // First two items (index 0 and 1)
                      const iconSrc = isRedIcon
                        ? '/images/red-diamond.svg'
                        : '/images/purple-diamond.svg';
                      const iconAlt = isRedIcon ? 'Risk Score Alert' : 'Task Alert';

                      return (
                        <div
                          key={task?.id}
                          className="flex items-center gap-3 sm:gap-4 lg:gap-3 p-3 sm:p-6 lg:p-3 border border-background-overlay rounded-base"
                        >
                          <img src={iconSrc} alt={iconAlt} className="w-6 h-6" />
                          <div className="flex-1">
                            <div className="text-md sm:text-base font-semibold text-text-primary">
                              {task?.taskName}
                            </div>
                            <div className="text-sm sm:text-sm font-normal text-text-primary">
                              {task?.taskDescription}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-6 lg:mt-3">
              <EmissionsSummaryTable />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default PortfolioClimateRisk;
