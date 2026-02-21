export const formatCurrency = (value: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

export const formatDate = (date: Date, locale: string = 'es-ES'): string => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const calculateMonthlyInterest = (balance: number, annualRate: number): number => {
  return (balance * annualRate) / 12;
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    food: '#FF6B6B',
    transport: '#4ECDC4',
    entertainment: '#FFE66D',
    utilities: '#95E1D3',
    shopping: '#C7B3E5',
    health: '#FFA07A',
    other: '#B8B8B8'
  };
  return colors[category] || '#B8B8B8';
};
