import type { PartnerConfig } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface MonthProgressBarProps {
  config: PartnerConfig;
  savedThisMonth: number;
  targetThisMonth: number;
}

export const MonthProgressBar = ({ config, savedThisMonth, targetThisMonth }: MonthProgressBarProps) => {
  const progress = (savedThisMonth / targetThisMonth) * 100;
  const isOnTrack = progress >= 100;
  const remaining = Math.max(0, targetThisMonth - savedThisMonth);

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
          Progreso de Este Mes
        </h3>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '4px' }}>
              Ahorrado
            </div>
            <div style={{ fontSize: config.theme.typography.sizes.xl, color: config.theme.colors.status.success, fontWeight: 700 }}>
              {formatCurrency(savedThisMonth, config.currency)}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '4px' }}>
              Meta del Mes
            </div>
            <div style={{ fontSize: config.theme.typography.sizes.xl, color: config.theme.colors.text.primary, fontWeight: 700 }}>
              {formatCurrency(targetThisMonth, config.currency)}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary }}>
              Progreso
            </span>
            <span style={{ 
              fontSize: config.theme.typography.sizes.sm, 
              color: isOnTrack ? config.theme.colors.status.success : config.theme.colors.status.warning, 
              fontWeight: 600 
            }}>
              {progress.toFixed(1)}%
            </span>
          </div>
          <div style={{ 
            width: '100%', 
            height: '12px', 
            backgroundColor: config.theme.colors.surface, 
            borderRadius: '6px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              width: `${Math.min(progress, 100)}%`, 
              height: '100%', 
              backgroundColor: isOnTrack ? config.theme.colors.status.success : config.theme.colors.primary,
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {!isOnTrack && (
          <div style={{ 
            padding: '12px', 
            backgroundColor: config.theme.colors.status.warning + '15', 
            borderRadius: '6px',
            borderLeft: `3px solid ${config.theme.colors.status.warning}`
          }}>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '4px' }}>
              Falta ahorrar para alcanzar la meta
            </div>
            <div style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.status.warning, fontWeight: 600 }}>
              {formatCurrency(remaining, config.currency)}
            </div>
          </div>
        )}

        {isOnTrack && (
          <div style={{ 
            padding: '12px', 
            backgroundColor: config.theme.colors.status.success + '15', 
            borderRadius: '6px',
            borderLeft: `3px solid ${config.theme.colors.status.success}`
          }}>
            <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.status.success, fontWeight: 600 }}>
              ¡Excelente! Has alcanzado tu meta de ahorro mensual
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
