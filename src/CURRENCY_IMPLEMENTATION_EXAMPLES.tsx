/**
 * Example Implementation: How to Add Currency Support to Components
 *
 * This file demonstrates how to modify existing components to support
 * the currency switching feature.
 */

import React from 'react';
import { useCurrencyValue, useCurrencyFormat, useCurrencySymbol } from 'hooks/useCurrencyValue';
import { useCurrency } from 'context/CurrencyContext';
import { convertINRToUSD, convertValueToMillions } from 'utils/currencyUtils';

// ============================================================================
// EXAMPLE 1: Portfolio Exposure Card
// ============================================================================
/**
 * Before: Hard-coded INR values
 */
function PortfolioExposureCardBefore() {
  return (
    <div className="card p-6 rounded-lg border">
      <h3 className="text-sm font-medium text-gray-600">Total Portfolio Exposure</h3>
      <p className="text-3xl font-bold mt-2">₹ 94,340 Cr</p>
    </div>
  );
}

/**
 * After: Dynamic currency conversion
 */
function PortfolioExposureCardAfter() {
  // Value in INR Crores from your database
  const exposureValue = 94340;

  // Use the hook to get currency-converted values
  const exposure = useCurrencyValue(exposureValue, 'Cr');

  return (
    <div className="card p-6 rounded-lg border">
      <h3 className="text-sm font-medium text-gray-600">Total Portfolio Exposure</h3>
      <p className="text-3xl font-bold mt-2">{exposure.displayText}</p>
      {/* Displays: ₹ 94,340 Cr when INR selected */}
      {/* Displays: $ 1,048.22 Millions when USD selected */}
    </div>
  );
}

// ============================================================================
// EXAMPLE 2: Holdings Data Table
// ============================================================================
/**
 * Before: Static currency display
 */
function HoldingsTableBefore() {
  const holdings = [
    { name: 'Company A', exposure: 5000, unit: 'Lakhs' },
    { name: 'Company B', exposure: 2500, unit: 'Lakhs' },
  ];

  return (
    <table className="w-full">
      <tbody>
        {holdings.map((holding) => (
          <tr key={holding.name}>
            <td>{holding.name}</td>
            <td className="text-right">
              ₹ {holding.exposure.toLocaleString()} {holding.unit}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * After: Currency-aware table
 */
function HoldingsTableAfter() {
  const holdings = [
    { name: 'Company A', exposure: 5000, unit: 'Lakhs' },
    { name: 'Company B', exposure: 2500, unit: 'Lakhs' },
  ];

  return (
    <table className="w-full">
      <tbody>
        {holdings.map((holding) => (
          <HoldingRow key={holding.name} holding={holding} />
        ))}
      </tbody>
    </table>
  );
}

function HoldingRow({ holding }: { holding: { name: string; exposure: number; unit: string } }) {
  const { symbol, formattedValue, unit } = useCurrencyFormat(holding.exposure, holding.unit);

  return (
    <tr>
      <td>{holding.name}</td>
      <td className="text-right">
        {symbol} {formattedValue} {unit}
      </td>
    </tr>
  );
}

// ============================================================================
// EXAMPLE 3: Chart Data Conversion
// ============================================================================
/**
 * Before: Chart with only INR data
 */
function PortfolioChartBefore() {
  const chartData = [
    { company: 'Company A', exposure: 25000 },
    { company: 'Company B', exposure: 15000 },
  ];

  return <SimpleChart data={chartData} />;
}

/**
 * After: Chart that adapts to selected currency
 */
function PortfolioChartAfter() {
  const { currency } = useCurrency();

  // Raw data in INR Lakhs
  const rawData = [
    { company: 'Company A', exposure: 25000 },
    { company: 'Company B', exposure: 15000 },
  ];

  // Convert chart data based on selected currency
  const chartData =
    currency === 'INR'
      ? rawData
      : rawData.map((item) => ({
          ...item,
          // Convert Lakhs INR to USD Millions
          exposure: convertValueToMillions(convertINRToUSD(item.exposure), 'Lakhs'),
        }));

  return (
    <SimpleChart
      data={chartData}
      xAxisLabel={currency === 'INR' ? 'Exposure (₹ Lakhs)' : 'Exposure ($ Millions)'}
    />
  );
}

// ============================================================================
// EXAMPLE 4: Metrics Card with Icon and Unit
// ============================================================================
/**
 * Before: Hard-coded currency and unit
 */
function MetricsCardBefore() {
  const value = 50000;

  return (
    <div className="card">
      <h4 className="text-sm text-gray-600">Market Value</h4>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold">₹</span>
        <span className="text-2xl font-bold">{value.toLocaleString()}</span>
        <span className="text-sm text-gray-600">Lakhs</span>
      </div>
    </div>
  );
}

/**
 * After: Dynamic currency and unit
 */
function MetricsCardAfter() {
  const value = 50000;
  const { symbol, formattedValue, unit } = useCurrencyFormat(value, 'Lakhs');

  return (
    <div className="card">
      <h4 className="text-sm text-gray-600">Market Value</h4>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold">{symbol}</span>
        <span className="text-2xl font-bold">{formattedValue}</span>
        <span className="text-sm text-gray-600">{unit}</span>
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 5: Custom Component with Manual Currency Handling
// ============================================================================
function CustomComparisonCard() {
  const { currency } = useCurrency();
  const currentValue = 100000; // in INR
  const targetValue = 120000; // in INR

  const current = useCurrencyValue(currentValue, 'Lakhs');
  const target = useCurrencyValue(targetValue, 'Lakhs');
  const difference = targetValue - currentValue;
  const differenceFormatted = useCurrencyValue(difference, 'Lakhs');

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Progress to Target</h3>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-sm text-gray-600">Current</label>
          <p className="text-2xl font-bold">{current.displayText}</p>
        </div>

        <div>
          <label className="text-sm text-gray-600">Target</label>
          <p className="text-2xl font-bold">{target.displayText}</p>
        </div>

        <div>
          <label className="text-sm text-gray-600">Remaining</label>
          <p className="text-2xl font-bold text-green-600">{differenceFormatted.displayText}</p>
        </div>
      </div>

      <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${(currentValue / targetValue) * 100}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-600 mt-2">
        {((currentValue / targetValue) * 100).toFixed(1)}% Complete
      </p>
    </div>
  );
}

// ============================================================================
// Helper Components (for demonstration)
// ============================================================================
function SimpleChart({ data, xAxisLabel }: { data: any[]; xAxisLabel?: string }) {
  return (
    <div className="chart-placeholder">
      <p>Chart would render here with data</p>
      <p>X-Axis: {xAxisLabel}</p>
    </div>
  );
}

// ============================================================================
// Export all examples for testing
// ============================================================================
export {
  PortfolioExposureCardBefore,
  PortfolioExposureCardAfter,
  HoldingsTableBefore,
  HoldingsTableAfter,
  PortfolioChartBefore,
  PortfolioChartAfter,
  MetricsCardBefore,
  MetricsCardAfter,
  CustomComparisonCard,
};
