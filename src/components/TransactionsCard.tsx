import type { PartnerConfig, Transaction } from '../types';
import { useStore } from '../hooks/useStore';
import { formatCurrency, formatDate } from '../utils/helpers';
import '../styles/cards.css';

interface TransactionsCardProps {
  config: PartnerConfig;
}

const CATEGORY_LABELS: Record<string, string> = {
  Uncategorized: 'Sin categoría',
  Food: 'Alimentos',
  Transport: 'Transporte',
  Housing: 'Vivienda',
  Health: 'Salud',
  Entertainment: 'Entretenimiento',
  Education: 'Educación',
  Shopping: 'Compras',
  Savings: 'Ahorros',
  Income: 'Ingreso',
  Transfer: 'Transferencia',
  Other: 'Otro'
};

const getStatusBadge = (status: Transaction['status'], config: PartnerConfig) => {
  const statusConfig: Record<Transaction['status'], { label: string; color: string; bgColor: string; }> = {
    Settled: {
      label: 'Liquidado',
      color: config.theme.colors.status.success,
      bgColor: config.theme.colors.status.success + '15'
    },
    Pending: {
      label: 'Pendiente',
      color: config.theme.colors.status.warning,
      bgColor: config.theme.colors.status.warning + '15'
    },
    Failed: {
      label: 'Fallido',
      color: config.theme.colors.status.error,
      bgColor: config.theme.colors.status.error + '15'
    }
  };

  const { label, color, bgColor } = statusConfig[status] ?? statusConfig.Pending;

  return (
    <span style={{
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '10px',
      fontWeight: 600,
      color,
      backgroundColor: bgColor,
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {label}
    </span>
  );
};

const thStyle = (config: PartnerConfig, textAlign: 'left' | 'right' = 'left'): React.CSSProperties => ({
  padding: '12px 16px',
  textAlign,
  fontSize: '11px',
  fontWeight: 600,
  color: config.theme.colors.text.secondary,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  backgroundColor: config.theme.colors.surface,
  borderBottom: `1px solid ${config.theme.colors.surface}`
});

export const TransactionsCard = ({ config }: TransactionsCardProps) => {
  const { wallet } = useStore();

  const recentTransactions = (wallet?.lastTransactions ?? []).slice(0, 6);

  return (
    <div className="card transactions-card" style={{ fontFamily: config.theme.typography.fontFamily, border: `0.5px solid ${config.theme.colors.primary}` }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary }}>
          {config.copy.dashboard.transactionsLabel}
        </h3>
      </div>
      <div className="card-body" style={{ padding: '0' }}>
        {recentTransactions.length === 0 ? (
          <p className="empty-state" style={{ padding: '20px' }}>Sin movimientos</p>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th style={thStyle(config)}>ID</th>
                <th style={thStyle(config)}>Estado</th>
                <th style={thStyle(config)}>Descripción</th>
                <th style={thStyle(config, 'right')}>Monto</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx.id} style={{ borderBottom: '1px solid ' + config.theme.colors.surface }}>
                  <td style={{ padding: '12px 16px', color: config.theme.colors.text.secondary, fontSize: '12px', fontWeight: 600 }}>
                    #{tx.id.slice(0, 8)}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    {getStatusBadge(tx.status, config)}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: config.theme.colors.text.primary, fontSize: '14px', marginBottom: '2px' }}>
                        {tx.description || CATEGORY_LABELS[tx.category] || tx.category}
                      </div>
                      <div style={{ fontSize: '11px', color: config.theme.colors.text.secondary }}>
                        {CATEGORY_LABELS[tx.category] ?? tx.category} • {formatDate(new Date(tx.occurredAt))}
                      </div>
                    </div>
                  </td>
                  <td style={{
                    padding: '12px 16px',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: tx.type === 'In' ? config.theme.colors.status.success : config.theme.colors.status.error,
                    textAlign: 'right',
                    whiteSpace: 'nowrap'
                  }}>
                    {tx.type === 'In' ? '+' : '-'}{formatCurrency(tx.amount, config.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
