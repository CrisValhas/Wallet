import type { PartnerConfig } from '../../types';

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  status: 'active' | 'completed' | 'paused';
  monthlyTarget: number;
  endDate: Date | string;
}
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface GoalCardProps {
  config: PartnerConfig;
  goal: SavingsGoal;
}

export const GoalCard = ({ config, goal }: GoalCardProps) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.currentAmount;
  
  const statusColors = {
    active: config.theme.colors.status.info,
    completed: config.theme.colors.status.success,
    paused: config.theme.colors.status.warning
  };

  const statusLabels = {
    active: 'Activo',
    completed: 'Completado',
    paused: 'Pausado'
  };

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
            {goal.name}
          </h3>
          <span style={{
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '10px',
            fontWeight: 600,
            color: statusColors[goal.status],
            backgroundColor: statusColors[goal.status] + '15',
            textTransform: 'uppercase'
          }}>
            {statusLabels[goal.status]}
          </span>
        </div>
      </div>
      <div className="card-body">
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary }}>
              Progreso
            </span>
            <span style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.primary, fontWeight: 600 }}>
              {progress.toFixed(1)}%
            </span>
          </div>
          <div style={{ 
            width: '100%', 
            height: '8px', 
            backgroundColor: config.theme.colors.surface, 
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              width: `${Math.min(progress, 100)}%`, 
              height: '100%', 
              backgroundColor: goal.status === 'completed' ? config.theme.colors.status.success : config.theme.colors.primary,
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary }}>Ahorrado</div>
            <div style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.status.success, fontWeight: 600 }}>
              {formatCurrency(goal.currentAmount, config.currency)}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary }}>Meta</div>
            <div style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.text.primary, fontWeight: 600 }}>
              {formatCurrency(goal.targetAmount, config.currency)}
            </div>
          </div>
        </div>

        {goal.status !== 'completed' && (
          <div style={{ 
            marginTop: '12px', 
            padding: '8px', 
            backgroundColor: config.theme.colors.surface, 
            borderRadius: '6px'
          }}>
            <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '4px' }}>
              Falta ahorrar
            </div>
            <div style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.accent, fontWeight: 600 }}>
              {formatCurrency(remaining, config.currency)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
