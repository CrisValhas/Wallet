import { useTranslation } from 'react-i18next';
import type { PartnerConfig } from '../types';
import { useStore } from '../hooks/useStore';
import { formatDate } from '../utils/helpers';
import '../styles/cards.css';

interface WalletInfoCardProps {
  config: PartnerConfig;
}

export const WalletInfoCard = ({ config }: WalletInfoCardProps) => {
  const { t } = useTranslation();
  const { wallet } = useStore();

  const annualRatePercent = wallet ? (wallet.annualInterestRate * 100).toFixed(2) : '—';
  const email = wallet?.walletInfo.email ?? '—';
  const createdAt = wallet?.walletInfo.createdAt ? formatDate(new Date(wallet.walletInfo.createdAt)) : '—';
  const mode = wallet?.walletInfo.partnerId ? config.mode : '—';

  return (
    <div className="card info-card" style={{ fontFamily: config.theme.typography.fontFamily, border: `0.5px solid ${config.theme.colors.primary}` }}>
      <div className="card-header" style={{ borderBottomColor: config.theme.colors.surface }}>
        <h3 style={{ fontSize: config.theme.typography.sizes.lg, color: config.theme.colors.text.primary }}>{t('dashboard.walletInfo')}</h3>
      </div>
      <div className="card-body">
        <div className="info-items">
          <div className="info-item">
            <label style={{ color: config.theme.colors.text.secondary }}>{t('dashboard.annualRate')}</label>
            <span className="info-value" style={{ color: config.theme.colors.accent }}>
              {annualRatePercent}%
            </span>
          </div>
          <div className="info-item">
            <label style={{ color: config.theme.colors.text.secondary }}>Moneda</label>
            <span className="info-value" style={{ color: config.theme.colors.text.primary }}>{config.currency}</span>
          </div>
          <div className="info-item">
            <label style={{ color: config.theme.colors.text.secondary }}>Usuario</label>
            <span className="info-value" style={{ color: config.theme.colors.text.primary, fontSize: config.theme.typography.sizes.sm }}>{email}</span>
          </div>
          <div className="info-item">
            <label style={{ color: config.theme.colors.text.secondary }}>Alta</label>
            <span className="info-value" style={{ color: config.theme.colors.text.primary }}>{createdAt}</span>
          </div>
          <div className="info-item">
            <label style={{ color: config.theme.colors.text.secondary }}>Modo</label>
            <span className="info-value" style={{
              color: config.theme.colors.text.onPrimary,
              backgroundColor: mode === 'BAAS' ? config.theme.colors.status.info : config.theme.colors.status.success,
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: config.theme.typography.sizes.xs
            }}>{mode}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
