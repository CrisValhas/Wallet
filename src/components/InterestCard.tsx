import type { PartnerConfig } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../utils/helpers';
import { useStore } from '../hooks/useStore';
import '../styles/cards.css';

interface InterestCardProps {
  config: PartnerConfig;
}

const MONTHS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

const buildProjection = (balance: number, annualRate: number) => {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const month = MONTHS[(now.getMonth() + i) % 12];
    const projected = balance * Math.pow(1 + annualRate / 12, i + 1);
    const interest = projected - balance;
    return { month, savings: Math.round(projected * 100) / 100, interest: Math.round(interest * 100) / 100 };
  });
};

export const InterestCard = ({ config }: InterestCardProps) => {
  const { wallet } = useStore();

  if (!wallet) return null;

  const monthlyInterest = (wallet.balance * wallet.annualInterestRate) / 12;
  const chartData = buildProjection(wallet.balance, wallet.annualInterestRate);

  return (
    <div className="card interest-card" style={{ fontFamily: config.theme.typography.fontFamily, border: `0.5px solid ${config.theme.colors.primary}` }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary }}>
          {config.copy.dashboard.interestLabel}
        </h3>
      </div>
      <div className="card-body">
        <div className="interest-stats">
          <div className="stat-item">
            <span className="stat-label" style={{ color: config.theme.colors.text.secondary }}>Interés acumulado</span>
            <span className="stat-value" style={{ color: config.theme.colors.status.success }}>
              {formatCurrency(wallet.computedInterest, config.currency)}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label" style={{ color: config.theme.colors.text.secondary }}>Proyección mensual</span>
            <span className="stat-value" style={{ color: config.theme.colors.accent }}>
              {formatCurrency(monthlyInterest, config.currency)}/mes
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={config.theme.colors.surface} />
            <XAxis dataKey="month" stroke={config.theme.colors.text.secondary} style={{ fontSize: '12px' }} />
            <YAxis stroke={config.theme.colors.text.secondary} style={{ fontSize: '12px' }} />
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
            <Line type="monotone" dataKey="savings" stroke={config.theme.colors.primary} strokeWidth={2} dot={{ fill: config.theme.colors.primary, r: 4 }} activeDot={{ r: 6 }} name="Saldo Proyectado" />
            <Line type="monotone" dataKey="interest" stroke={config.theme.colors.status.success} strokeWidth={2} dot={{ fill: config.theme.colors.status.success, r: 4 }} activeDot={{ r: 6 }} name="Interés Acumulado" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
