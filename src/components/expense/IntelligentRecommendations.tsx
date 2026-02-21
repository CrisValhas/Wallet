import type { PartnerConfig, CategoryBudget } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import '../../styles/cards.css';

interface IntelligentRecommendationsProps {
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

export const IntelligentRecommendations = ({ config, budgets }: IntelligentRecommendationsProps) => {
  const getRecommendations = () => {
    const recommendations: Array<{ type: 'warning' | 'success' | 'info'; message: string; category?: string }> = [];

    budgets.forEach(budget => {
      const progress = (budget.spentAmount / budget.budgetAmount) * 100;
      
      if (progress > 100) {
        recommendations.push({
          type: 'warning',
          category: budget.category,
          message: `Has excedido tu presupuesto en ${CATEGORY_LABELS[budget.category]} por ${formatCurrency(budget.spentAmount - budget.budgetAmount, config.currency)}. Considera reducir gastos en esta categoría.`
        });
      } else if (progress < 70) {
        recommendations.push({
          type: 'success',
          category: budget.category,
          message: `¡Excelente manejo en ${CATEGORY_LABELS[budget.category]}! Has gastado solo el ${progress.toFixed(0)}% de tu presupuesto. Sigue así.`
        });
      } else if (progress > 90) {
        recommendations.push({
          type: 'info',
          category: budget.category,
          message: `Estás cerca del límite en ${CATEGORY_LABELS[budget.category]} (${progress.toFixed(0)}%). Modera tus gastos en lo que resta del mes.`
        });
      }
    });

    // Ordenar: warnings primero, luego info, luego success
    const order = { warning: 1, info: 2, success: 3 };
    return recommendations.sort((a, b) => order[a.type] - order[b.type]);
  };

  const recommendations = getRecommendations();

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return '📊';
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'warning': return config.theme.colors.status.error;
      case 'success': return config.theme.colors.status.success;
      case 'info': return config.theme.colors.status.info;
      default: return config.theme.colors.text.secondary;
    }
  };

  return (
    <div className="card" style={{ 
      border: `0.5px solid ${config.theme.colors.primary}`,
      fontFamily: config.theme.typography.fontFamily
    }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary, margin: 0, fontWeight: 600 }}>
          💡 Recomendaciones Inteligentes
        </h3>
        <p style={{ fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, margin: '4px 0 0' }}>
          Análisis de tus gastos vs objetivos
        </p>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recommendations.length === 0 ? (
            <div style={{ 
              padding: '24px', 
              textAlign: 'center', 
              color: config.theme.colors.text.secondary 
            }}>
              No hay recomendaciones disponibles
            </div>
          ) : (
            recommendations.map((rec, index) => (
              <div 
                key={index}
                style={{
                  padding: '16px',
                  borderLeft: `4px solid ${getColor(rec.type)}`,
                  backgroundColor: getColor(rec.type) + '08',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{getIcon(rec.type)}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ 
                      margin: 0, 
                      fontSize: config.theme.typography.sizes.sm, 
                      color: config.theme.colors.text.primary,
                      lineHeight: '1.5'
                    }}>
                      {rec.message}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          backgroundColor: config.theme.colors.surface, 
          borderRadius: '8px' 
        }}>
          <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.primary, fontWeight: 600, marginBottom: '8px' }}>
            💰 Consejo del Mes
          </div>
          <p style={{ 
            margin: 0, 
            fontSize: config.theme.typography.sizes.sm, 
            color: config.theme.colors.text.secondary,
            lineHeight: '1.6'
          }}>
            Identifica gastos innecesarios y redirige ese dinero a tus objetivos de ahorro. Pequeños ajustes pueden generar grandes resultados a largo plazo.
          </p>
        </div>
      </div>
    </div>
  );
};
