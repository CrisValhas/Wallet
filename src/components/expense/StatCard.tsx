import type { PartnerConfig } from '../../types';
import '../../styles/cards.css';

interface StatCardProps {
  config: PartnerConfig;
  title: string;
  value: string;
  subtitle?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon?: string;
}

export const StatCard = ({ config, title, value, subtitle, trend, icon }: StatCardProps) => {
  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary, margin: 0, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {title}
          </h3>
          {icon && <span style={{ fontSize: '20px' }}>{icon}</span>}
        </div>
      </div>
      <div className="card-body">
        <div style={{ fontSize: config.theme.typography.sizes['2xl'], fontWeight: 700, color: config.theme.colors.primary, marginBottom: '8px' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary }}>
            {subtitle}
          </div>
        )}
        {trend && (
          <div style={{ 
            marginTop: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: config.theme.typography.sizes.sm,
            color: trend.isPositive ? config.theme.colors.status.success : config.theme.colors.status.error,
            fontWeight: 600
          }}>
            <span>{trend.isPositive ? '↑' : '↓'}</span>
            <span>{trend.value}</span>
          </div>
        )}
      </div>
    </div>
  );
};
