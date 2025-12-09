import { useCurrency } from '../context/CurrencyContext';
import {
  convertINRToUSD,
  convertValueToMillions,
  getCurrencySymbol,
  formatNumber,
} from '../utils/currencyUtils';

/**
 * Hook to get currency-formatted values
 * Automatically converts between INR and USD
 * Converts units between Lakhs/Cr and Millions
 */
export const useCurrencyValue = (
  valueInINR: number,
  unitInINR: string = 'Lakhs'
) => {
  const { currency } = useCurrency();

  if (currency === 'INR') {
    return {
      value: formatNumber(valueInINR, 0),
      unit: unitInINR,
      symbol: '₹',
      displayText: `₹ ${formatNumber(valueInINR, 0)} ${unitInINR}`,
    };
  } else {
    // Convert to USD
    const convertedValue = convertINRToUSD(valueInINR);
    const convertedInMillions = convertValueToMillions(convertedValue, unitInINR);

    return {
      value: formatNumber(convertedInMillions, 2),
      unit: 'Millions',
      symbol: '$',
      displayText: `$ ${formatNumber(convertedInMillions, 2)} Millions`,
    };
  }
};

/**
 * Hook to convert and format currency values
 * Returns separate value and unit for more flexible usage
 */
export const useCurrencyFormat = (valueInINR: number, unitInINR: string = 'Lakhs') => {
  const { currency } = useCurrency();

  if (currency === 'INR') {
    return {
      value: valueInINR,
      formattedValue: formatNumber(valueInINR, 0),
      unit: unitInINR,
      symbol: '₹',
    };
  } else {
    const convertedValue = convertINRToUSD(valueInINR);
    const convertedInMillions = convertValueToMillions(convertedValue, unitInINR);

    return {
      value: convertedInMillions,
      formattedValue: Number(formatNumber(convertedInMillions, 2)).toFixed(0),
      unit: 'Millions',
      symbol: '$',
    };
  }
};

/**
 * Hook to get only the currency symbol based on current currency
 */
export const useCurrencySymbol = () => {
  const { currency } = useCurrency();
  return getCurrencySymbol(currency);
};
