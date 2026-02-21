import type { PartnerConfig } from '../../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface ExpenseDistributionChartProps {
  config: PartnerConfig;
  data: Array<{ name: string; value: number; }>;
}

const CATEGORY_LABELS: Record<string, string> = {
  food: 'Alimentos',
  transport: 'Transporte',
  entertainment: 'Entretenimiento',
  utilities: 'Servicios',
  shopping: 'Compras',
  health: 'Salud',
  other: 'Otros'
};

export const ExpenseDistributionChart = ({ config, data }: ExpenseDistributionChartProps) => {
  const COLORS = [
    config.theme.colors.primary,
    config.theme.colors.accent,
    config.theme.colors.status.success,
    config.theme.colors.status.warning,
    config.theme.colors.status.info,
    config.theme.colors.status.error,
    config.theme.colors.text.secondary
  ];

  const formattedData = data.map(item => ({
    ...item,
    name: CATEGORY_LABELS[item.name] || item.name
  }));

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
          Distribución de Gastos
        </h3>
        <p style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, margin: '4px 0 0' }}>
          Por categoría este mes
        </p>
      </div>
      <div className="card-body">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={formattedData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {formattedData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: config.theme.colors.background, 
                border: `1px solid ${config.theme.colors.primary}`,
                fontFamily: config.theme.typography.fontFamily,
                borderRadius: '8px'
              }}
              formatter={(value) => formatCurrency(value as number, config.currency)}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
