import { useState, useEffect } from 'react';
import { usePartnerStore } from '../hooks/usePartnerStore';
import { useStore } from '../hooks/useStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { formatCurrency, formatDate } from '../utils/helpers';
import { transactionsApi } from '../services/api';
import type { Transaction } from '../types';
import '../styles/dashboard.css';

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

export const ExpenseDetail = () => {
  const config = usePartnerStore((state) => state.config);
  const { wallet } = useStore();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingTx, setLoadingTx] = useState(false);

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');
  const [filterTransactionId, setFilterTransactionId] = useState<string>('');

  useEffect(() => {
    setLoadingTx(true);
    transactionsApi.getAll({ limit: 100 })
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoadingTx(false));
  }, []);

  if (!config) return <div>Loading...</div>;

  // Category breakdown for pie chart
  const categoryTotals = transactions
    .filter((tx) => tx.type === 'Out')
    .reduce<Record<string, number>>((acc, tx) => {
      acc[tx.category] = (acc[tx.category] ?? 0) + tx.amount;
      return acc;
    }, {});

  const avgCategoryData = Object.entries(categoryTotals).map(([cat, val]) => ({
    name: CATEGORY_LABELS[cat] ?? cat,
    value: val
  }));

  // Monthly trend (group Out transactions by month)
  const monthlyTotals = transactions
    .filter((tx) => tx.type === 'Out')
    .reduce<Record<string, number>>((acc, tx) => {
      const m = tx.occurredAt.slice(0, 7);
      acc[m] = (acc[m] ?? 0) + tx.amount;
      return acc;
    }, {});

  const monthlyTrendData = Object.entries(monthlyTotals)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, total]) => ({ month: month.slice(5), total }));

  const COLORS = [
    config.theme.colors.primary,
    config.theme.colors.accent,
    config.theme.colors.status.success,
    config.theme.colors.status.warning,
    config.theme.colors.status.info,
    config.theme.colors.status.error,
    config.theme.colors.text.secondary
  ];

  const totalExpenses = transactions.filter((tx) => tx.type === 'Out').reduce((s, tx) => s + tx.amount, 0);

  const filteredTransactions = transactions.filter((tx) => {
    if (filterCategory !== 'all' && tx.category !== filterCategory) return false;
    if (filterDate && !tx.occurredAt.startsWith(filterDate)) return false;
    if (filterTransactionId && !tx.id.includes(filterTransactionId)) return false;
    return true;
  });

  const getStatusBadge = (status: Transaction['status']) => {
    const map: Record<Transaction['status'], { label: string; color: string; bg: string }> = {
      Settled: { label: 'Liquidado', color: config.theme.colors.status.success, bg: config.theme.colors.status.success + '15' },
      Pending: { label: 'Pendiente', color: config.theme.colors.status.warning, bg: config.theme.colors.status.warning + '15' },
      Failed:  { label: 'Fallido',   color: config.theme.colors.status.error,   bg: config.theme.colors.status.error + '15' }
    };
    const { label, color, bg } = map[status] ?? map.Pending;
    return (
      <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 600, color, backgroundColor: bg, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label}
      </span>
    );
  };

  const thStyle: React.CSSProperties = {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '11px',
    fontWeight: 600,
    color: config.theme.colors.text.secondary,
    textTransform: 'uppercase',
    backgroundColor: config.theme.colors.surface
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
          Detalle de Gastos
        </h1>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
          <div className="card-body">
            <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>Balance Total</div>
            <div style={{ fontSize: config.theme.typography.sizes['2xl'], color: config.theme.colors.primary, fontWeight: 700 }}>
              {formatCurrency(wallet?.balance ?? 0, config.currency)}
            </div>
          </div>
        </div>
        <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
          <div className="card-body">
            <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>Total Gastado</div>
            <div style={{ fontSize: config.theme.typography.sizes['2xl'], color: config.theme.colors.status.error, fontWeight: 700 }}>
              {formatCurrency(totalExpenses, config.currency)}
            </div>
          </div>
        </div>
        <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
          <div className="card-body">
            <div style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>Número de Movimientos</div>
            <div style={{ fontSize: config.theme.typography.sizes['2xl'], color: config.theme.colors.text.primary, fontWeight: 700 }}>
              {transactions.length}
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
          <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
            <h3 style={{ fontSize: config.theme.typography.sizes.lg, margin: 0 }}>Tendencia de Gastos</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={config.theme.colors.surface} />
                <XAxis dataKey="month" stroke={config.theme.colors.text.secondary} />
                <YAxis stroke={config.theme.colors.text.secondary} />
                <Tooltip
                  contentStyle={{ backgroundColor: config.theme.colors.background, border: `1px solid ${config.theme.colors.primary}`, fontFamily: config.theme.typography.fontFamily }}
                  formatter={(value) => formatCurrency(value as number, config.currency)}
                />
                <Bar dataKey="total" fill={config.theme.colors.primary} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
          <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
            <h3 style={{ fontSize: config.theme.typography.sizes.lg, margin: 0 }}>Por Categoría</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={avgCategoryData} cx="50%" cy="50%" labelLine={false} outerRadius={80} dataKey="value">
                  {avgCategoryData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: config.theme.colors.background, border: `1px solid ${config.theme.colors.primary}`, fontFamily: config.theme.typography.fontFamily }}
                  formatter={(value) => formatCurrency(value as number, config.currency)}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filters and Transaction List */}
      <div className="card" style={{ border: `0.5px solid ${config.theme.colors.primary}` }}>
        <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
          <h3 style={{ fontSize: config.theme.typography.sizes.lg, margin: 0 }}>Detalle de Transacciones</h3>
        </div>
        <div className="card-body" style={{ padding: '20px' }}>
          {/* Filters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>Categoría</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', border: `1px solid ${config.theme.colors.surface}`, borderRadius: '6px', fontSize: config.theme.typography.sizes.sm, fontFamily: config.theme.typography.fontFamily }}
              >
                <option value="all">Todas</option>
                {Object.keys(CATEGORY_LABELS).map((cat) => (
                  <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>Fecha</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', border: `1px solid ${config.theme.colors.surface}`, borderRadius: '6px', fontSize: config.theme.typography.sizes.sm, fontFamily: config.theme.typography.fontFamily }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: config.theme.typography.sizes.xs, color: config.theme.colors.text.secondary, marginBottom: '8px' }}>ID de Transacción</label>
              <input
                type="text"
                placeholder="Buscar por ID..."
                value={filterTransactionId}
                onChange={(e) => setFilterTransactionId(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', border: `1px solid ${config.theme.colors.surface}`, borderRadius: '6px', fontSize: config.theme.typography.sizes.sm, fontFamily: config.theme.typography.fontFamily }}
              />
            </div>
          </div>

          {loadingTx ? (
            <div style={{ textAlign: 'center', padding: '40px', color: config.theme.colors.text.secondary }}>Cargando transacciones…</div>
          ) : (
            <table className="transactions-table" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Estado</th>
                  <th style={thStyle}>Descripción</th>
                  <th style={thStyle}>Categoría</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} style={{ borderBottom: '1px solid ' + config.theme.colors.surface }}>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: config.theme.colors.text.secondary, fontWeight: 600 }}>
                      #{tx.id.slice(0, 8)}
                    </td>
                    <td style={{ padding: '12px 16px' }}>{getStatusBadge(tx.status)}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ fontWeight: 600, color: config.theme.colors.text.primary, fontSize: '14px', marginBottom: '2px' }}>
                        {tx.description || CATEGORY_LABELS[tx.category] || tx.category}
                      </div>
                      <div style={{ fontSize: '11px', color: config.theme.colors.text.secondary }}>
                        {formatDate(new Date(tx.occurredAt))}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: config.theme.colors.text.secondary }}>
                      {CATEGORY_LABELS[tx.category] ?? tx.category}
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: '14px', color: tx.type === 'In' ? config.theme.colors.status.success : config.theme.colors.status.error, textAlign: 'right' }}>
                      {tx.type === 'In' ? '+' : '-'}{formatCurrency(tx.amount, config.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loadingTx && filteredTransactions.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: config.theme.colors.text.secondary }}>
              No se encontraron transacciones con los filtros aplicados
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
