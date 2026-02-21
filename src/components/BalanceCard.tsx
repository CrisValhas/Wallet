import type { PartnerConfig } from '../types';
import { formatCurrency } from '../utils/helpers';
import { useStore } from '../hooks/useStore';
import '../styles/cards.css';

interface BalanceCardProps {
  config: PartnerConfig;
}

export const BalanceCard = ({ config }: BalanceCardProps) => {
  const { wallet } = useStore();

  if (!wallet) return null;

  // total deposited ≈ balance − computedInterest (approximate)
  const totalDeposited = Math.max(0, wallet.balance - wallet.computedInterest);

  return (
    <div className="card balance-card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary }}>
          {config.copy.dashboard.balanceLabel}
        </h3>
      </div>
      <div className="card-body">
        <div style={{ marginBottom: '20px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '8px'
          }}>
            <span style={{ 
              fontSize: config.theme.typography.sizes.sm, 
              color: config.theme.colors.text.secondary 
            }}>Total Depositado</span>
            <span style={{ 
              fontSize: config.theme.typography.sizes.base, 
              fontWeight: 600,
              color: config.theme.colors.text.primary 
            }}>
              {formatCurrency(totalDeposited, config.currency)}
            </span>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            paddingBottom: '12px',
            borderBottom: `1px solid ${config.theme.colors.surface}`
          }}>
            <span style={{ 
              fontSize: config.theme.typography.sizes.sm, 
              color: config.theme.colors.text.secondary 
            }}>Interés Generado</span>
            <span style={{ 
              fontSize: config.theme.typography.sizes.base, 
              fontWeight: 600,
              color: config.theme.colors.status.success 
            }}>
              +{formatCurrency(wallet.computedInterest, config.currency)}
            </span>
          </div>
        </div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <span style={{ 
            fontSize: config.theme.typography.sizes.lg, 
            fontWeight: 600,
            color: config.theme.colors.text.primary 
          }}>Saldo Total</span>
          <div className="balance-amount" style={{ color: config.theme.colors.accent, margin: 0 }}>
            {formatCurrency(wallet.balance, config.currency)}
          </div>
        </div>
      </div>
    </div>
  );
};
