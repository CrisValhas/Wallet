import type { PartnerConfig, CategoryBudget } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface CategoryGoalEditorProps {
  config: PartnerConfig;
  budgets: CategoryBudget[];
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

export const CategoryGoalEditor = ({ config, budgets }: CategoryGoalEditorProps) => {

  const getStatusColor = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100;
    if (percentage <= 70) return config.theme.colors.status.success;
    if (percentage <= 90) return config.theme.colors.status.warning;
    return config.theme.colors.status.error;
  };

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
          Objetivos por Categoría
        </h3>
      </div>
      <div className="card-body" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {budgets.map((budget) => {
            const progress = (budget.spentAmount / budget.budgetAmount) * 100;
            const statusColor = getStatusColor(budget.spentAmount, budget.budgetAmount);
            const isOverBudget = progress > 100;

            return (
              <div 
                key={budget.category}
                style={{
                  padding: '16px',
                  border: `1px solid ${statusColor}`,
                  borderRadius: '8px',
                  backgroundColor: statusColor + '08'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontSize: config.theme.typography.sizes.base, color: config.theme.colors.text.primary, fontWeight: 600 }}>
                      {CATEGORY_LABELS[budget.category]}
                    </div>
                    <div style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginTop: '4px' }}>
                      Gastado: {formatCurrency(budget.spentAmount, config.currency)} de {formatCurrency(budget.budgetAmount, config.currency)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: config.theme.typography.sizes.xl, color: statusColor, fontWeight: 700 }}>
                      {progress.toFixed(0)}%
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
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
                      backgroundColor: statusColor,
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                </div>

                {isOverBudget && (
                  <div style={{ 
                    padding: '8px', 
                    backgroundColor: config.theme.colors.status.error + '15', 
                    borderRadius: '4px',
                    fontSize: config.theme.typography.sizes.xs,
                    color: config.theme.colors.status.error,
                    fontWeight: 600
                  }}>
                    ⚠️ Presupuesto excedido por {formatCurrency(budget.spentAmount - budget.budgetAmount, config.currency)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
