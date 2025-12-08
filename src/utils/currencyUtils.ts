/**
 * Currency conversion and formatting utilities
 */

export const CONVERSION_RATE = 900; // 1 USD = 900 INR

/**
 * Convert INR amount to USD
 * @param amountInINR - Amount in Indian Rupees
 * @returns Amount in USD
 */
export const convertINRToUSD = (amountInINR: number): number => {
  return amountInINR / CONVERSION_RATE;
};

/**
 * Convert USD amount to INR
 * @param amountInUSD - Amount in US Dollars
 * @returns Amount in Indian Rupees
 */
export const convertUSDToINR = (amountInUSD: number): number => {
  return amountInUSD * CONVERSION_RATE;
};

/**
 * Convert unit from Indian format to US format
 * @param unit - Unit in Indian format (Lakhs, Cr, etc.)
 * @returns Unit in US format (Millions)
 */
export const convertUnit = (unit: string): string => {
  switch (unit.toLowerCase()) {
    case 'lakhs':
      return 'Millions';
    case 'cr':
      return 'Millions';
    default:
      return unit;
  }
};

/**
 * Convert value from Lakhs/Cr to equivalent Millions
 * 1 Cr = 10 Million (since 1 Cr = 1,00,00,000 and 1 Million = 10,00,000)
 * 1 Lakh = 0.1 Million
 * @param value - Value in Lakhs or Cr
 * @param unit - Unit (Lakhs or Cr)
 * @returns Value in Millions
 */
export const convertValueToMillions = (value: number, unit: string): number => {
  const unitLower = unit.toLowerCase();
  if (unitLower === 'cr' || unitLower === 'crores') {
    return value * 10; // 1 Cr = 10 Million
  } else if (unitLower === 'lakhs') {
    return value; // 1 Lakh = 0.1 Million
  }
  return value;
};

/**
 * Get currency symbol based on currency type
 * @param currency - Currency type (INR or USD)
 * @returns Currency symbol
 */
export const getCurrencySymbol = (currency: 'INR' | 'USD'): string => {
  return currency === 'INR' ? '₹' : '$';
};

/**
 * Format number with commas
 * @param value - Number to format
 * @param decimals - Number of decimal places
 * @returns Formatted string
 */
export const formatNumber = (value: number, decimals: number = 0): string => {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

/**
 * Format currency value with symbol
 * @param value - Numeric value
 * @param currency - Currency type (INR or USD)
 * @param decimals - Number of decimal places
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number, currency: 'INR' | 'USD', decimals: number = 0): string => {
  const symbol = getCurrencySymbol(currency);
  const formatted = formatNumber(value, decimals);
  return `${symbol} ${formatted}`;
};

/**
 * Convert and format value based on currency
 * @param value - Original value in INR
 * @param unit - Original unit (Lakhs, Cr, etc.)
 * @param targetCurrency - Target currency (INR or USD)
 * @returns Object with converted value and new unit
 */
export const convertAndFormatValue = (
  value: number,
  unit: string,
  targetCurrency: 'INR' | 'USD'
): { value: string; unit: string } => {
  if (targetCurrency === 'INR') {
    return {
      value: formatNumber(value, 0),
      unit: unit,
    };
  } else {
    // Convert to USD and change unit to Millions
    const convertedValue = convertINRToUSD(value);
    const convertedValueInMillions = convertValueToMillions(convertedValue, unit);
    return {
      value: formatNumber(convertedValueInMillions, 2),
      unit: 'Millions',
    };
  }
};
