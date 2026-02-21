import { useEffect } from 'react';
import { usePartnerStore } from '../hooks/usePartnerStore';
import { useStore } from '../hooks/useStore';
import { useAuthStore } from '../hooks/useAuthStore';
import { BalanceCard } from '../components/BalanceCard';
import { InterestCard } from '../components/InterestCard';
import { TransactionsCard } from '../components/TransactionsCard';
import { WalletInfoCard } from '../components/WalletInfoCard';
import { BannerCard } from '../components/BannerCard';
import '../styles/dashboard.css';

export const Dashboard = () => {
  const config = usePartnerStore((state) => state.config);
  const { loadWallet, loading, error } = useStore();
  const { logout, user } = useAuthStore();

  useEffect(() => {
    loadWallet();
  }, [loadWallet]);

  if (!config) return <div>Loading...</div>;

  return (
    <div 
      className="dashboard"
      style={{ 
        backgroundColor: config.theme.backgroundColor,
        fontFamily: config.theme.typography.fontFamily
      }}
    >
      <div className="dashboard-header">
        <h1 style={{ fontSize: config.theme.typography.sizes['2xl'] }}>
          {config.copy.dashboard.title}
        </h1>
        <div className="dashboard-actions">
          {user && (
            <span style={{ fontSize: config.theme.typography.sizes.sm, color: config.theme.colors.text.secondary, alignSelf: 'center', marginRight: '8px' }}>
              {user.email}
            </span>
          )}
          <button 
            className="btn btn-secondary"
            style={{ fontFamily: config.theme.typography.fontFamily }}
            onClick={logout}
          >
            Cerrar sesión
          </button>
          <button 
            className="btn btn-primary" 
            style={{ 
              backgroundColor: config.theme.colors.primary,
              color: config.theme.colors.text.onPrimary,
              fontFamily: config.theme.typography.fontFamily,
            }}
          >
            {config.copy.dashboard.saveButton}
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
          Cargando billetera…
        </div>
      )}

      {!loading && (
        <div className="dashboard-grid">
          <div className="dashboard-column">
            <div className="grid-item">
              <BalanceCard config={config} />
            </div>
            <div className="grid-item">
              <InterestCard config={config} />
            </div>
            <div className="grid-item">
              <BannerCard config={config} />
            </div>
          </div>

          <div className="dashboard-column">
            <div className="grid-item">
              <WalletInfoCard config={config} />
            </div>
            <div className="grid-item">
              <TransactionsCard config={config} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
