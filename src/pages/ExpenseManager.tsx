import { useState, useEffect } from 'react';
import { usePartnerStore } from '../hooks/usePartnerStore';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/expense/StatCard';
import { TabSelector } from '../components/expense/TabSelector';
import { SavingsEvolutionChart } from '../components/expense/SavingsEvolutionChart';
import { ExpenseDistributionChart } from '../components/expense/ExpenseDistributionChart';
import { MonthProgressBar } from '../components/expense/MonthProgressBar';
import { formatCurrency } from '../utils/helpers';
import { expenseApi } from '../services/api';
import type { MonthlySummaryResponse } from '../types';
import '../styles/dashboard.css';

export const ExpenseManager = () => {
  const config = usePartnerStore((state) => state.config);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'resumen' | 'insights' | 'configuracion'>('resumen');

  const [months, setMonths] = useState<string[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [summary, setSummary] = useState<MonthlySummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load available months
  useEffect(() => {
    expenseApi.getMonths()
      .then((data) => {
        setMonths(data);
        if (data.length > 0) setSelectedMonth(data[0]);
      })
      .catch(() => setError('No se pudieron cargar los períodos'));
  }, []);

  // Load summary when selected month changes
  useEffect(() => {
    if (!selectedMonth) return;
    setLoading(true);
    setError(null);
    expenseApi.getSummary(selectedMonth)
      .then(setSummary)
      .catch(() => setError('No se pudo cargar el resumen del período'))
      .finally(() => setLoading(false));
  }, [selectedMonth]);

  if (!config) return <div>Loading...</div>;

  // Map breakdownByCategory to ExpenseDistributionChart data
  const expenseData = (summary?.breakdownByCategory ?? []).map((b) => ({
    name: b.category,
    value: b.amount
  }));

  // Map trendLineData to SavingsEvolutionChart format
  const trendData = (summary?.trendLineData ?? []).map((t) => ({
    month: t.month,
    Ingresos: t.income,
    Gastos: t.expenses,
    Ahorros: t.savings
  }));

  const trendGoals = [
    { id: 'income', name: 'Ingresos' },
    { id: 'expenses', name: 'Gastos' },
    { id: 'savings', name: 'Ahorros' }
  ];

  const severityColor = (severity: 'Info' | 'Warning' | 'Critical') => {
    if (severity === 'Critical') return config.theme.colors.status.error;
    if (severity === 'Warning') return config.theme.colors.status.warning;
    return config.theme.colors.status.info;
  };

  return (
    <div
      className="dashboard"
      style={{
        backgroundColor: config.theme.backgroundColor,
        fontFamily: config.theme.typography.fontFamily
      }}
    >
      <div className="dashboard-header" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: config.theme.typography.sizes['2xl'], margin: 0 }}>
          Gestor de Gastos
        </h1>
        <div className="dashboard-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {months.length > 0 && (
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: `1.5px solid ${config.theme.colors.primary}`,
                color: config.theme.colors.text.primary,
                backgroundColor: '#fff',
                fontSize: config.theme.typography.sizes.sm,
                cursor: 'pointer'
              }}
            >
              {months.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          )}
          <button
            className="btn btn-secondary"
            style={{ fontFamily: config.theme.typography.fontFamily }}
            onClick={() => navigate(`/${config.id}/expense-detail`)}
          >
            Detalle de Gastos
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          padding: '12px 16px',
          backgroundColor: config.theme.colors.status.error + '15',
          border: `1px solid ${config.theme.colors.status.error}`,
          borderRadius: '8px',
          color: config.theme.colors.status.error,
          marginBottom: '16px',
          fontSize: config.theme.typography.sizes.sm
        }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: config.theme.colors.text.secondary }}>
          Cargando período…
        </div>
      )}

      {!loading && summary && (
        <>
          {/* Stat cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            marginBottom: '32px'
          }}>
            <StatCard
              config={config}
              title="Ingresos"
              value={formatCurrency(summary.income, config.currency)}
              subtitle={summary.month}
              icon="💰"
            />
            <StatCard
              config={config}
              title="Gastos"
              value={formatCurrency(summary.expenses, config.currency)}
              subtitle={summary.month}
              trend={{ value: `${summary.savingsRate.toFixed(1)}% tasa de ahorro`, isPositive: summary.savingsRate >= 20 }}
              icon="📤"
            />
            <StatCard
              config={config}
              title="Ahorros"
              value={formatCurrency(summary.savings, config.currency)}
              subtitle={`${summary.savingsRate.toFixed(1)}% del ingreso`}
              trend={{ value: summary.savings >= 0 ? 'Positivo' : 'Déficit', isPositive: summary.savings >= 0 }}
              icon="📈"
            />
          </div>

          <TabSelector config={config} onTabChange={setActiveTab} />

          {activeTab === 'resumen' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <SavingsEvolutionChart
                  config={config}
                  data={trendData}
                  goals={trendGoals as never}
                />
                <MonthProgressBar
                  config={config}
                  savedThisMonth={summary.savings}
                  targetThisMonth={summary.income * 0.2}
                />
              </div>
              <ExpenseDistributionChart config={config} data={expenseData} />
            </div>
          )}

          {activeTab === 'insights' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {summary.recommendations.length === 0 ? (
                <div className="card" style={{ padding: '24px', border: `0.5px solid ${config.theme.colors.primary}` }}>
                  <p style={{ color: config.theme.colors.text.secondary }}>Sin recomendaciones para este período.</p>
                </div>
              ) : (
                summary.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    className="card"
                    style={{
                      padding: '20px',
                      border: `1px solid ${severityColor(rec.severity)}`,
                      backgroundColor: severityColor(rec.severity) + '10',
                      borderRadius: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <span style={{ fontSize: '20px' }}>
                        {rec.severity === 'Critical' ? '🔴' : rec.severity === 'Warning' ? '⚠️' : 'ℹ️'}
                      </span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: config.theme.typography.sizes.base, color: config.theme.colors.text.primary, marginBottom: '4px' }}>
                          {rec.title}
                        </div>
                        <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary }}>
                          {rec.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'configuracion' && (
            <div className="card" style={{
              border: `0.5px solid ${config.theme.colors.primary}`,
              fontFamily: config.theme.typography.fontFamily,
              padding: '32px'
            }}>
              <h2 style={{ fontSize: config.theme.typography.sizes.xl, marginBottom: '16px' }}>
                Configuración de Ahorro Automático
              </h2>
              <p style={{ color: config.theme.colors.text.secondary }}>
                Próximamente: Aquí podrás configurar tus objetivos de ahorro, establecer metas automáticas y gestionar tus preferencias.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
