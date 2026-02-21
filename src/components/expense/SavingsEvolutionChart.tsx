import type { PartnerConfig } from '../../types';

interface SavingsGoal {
  id: string;
  name: string;
  status?: string;
}
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface MonthlyGoalProgress {
  month: string;
  [goalName: string]: number | string;
}

interface SavingsEvolutionChartProps {
  config: PartnerConfig;
  data: MonthlyGoalProgress[];
  goals: SavingsGoal[];
}

export const SavingsEvolutionChart = ({ config, data, goals }: SavingsEvolutionChartProps) => {
  const colors = [
    config.theme.colors.primary,
    config.theme.colors.accent,
    config.theme.colors.status.success,
    config.theme.colors.status.info,
    config.theme.colors.status.warning
  ];

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
          Evolución de Ahorros
        </h3>
        <p style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, margin: '4px 0 0' }}>
          Últimos 6 meses
        </p>
      </div>
      <div className="card-body">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={config.theme.colors.surface} />
            <XAxis 
              dataKey="month" 
              stroke={config.theme.colors.text.secondary}
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke={config.theme.colors.text.secondary}
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: config.theme.colors.background, 
                border: `1px solid ${config.theme.colors.primary}`,
                fontFamily: config.theme.typography.fontFamily,
                borderRadius: '8px',
                padding: '10px'
              }}
              formatter={(value) => formatCurrency(value as number, config.currency)}
            />
            <Legend />
            {goals.filter(g => g.status === 'active' || g.status === 'completed').map((goal, index) => (
              <Line 
                key={goal.id}
                type="monotone" 
                dataKey={goal.name}
                stroke={colors[index % colors.length]} 
                strokeWidth={2}
                dot={{ fill: colors[index % colors.length], r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
