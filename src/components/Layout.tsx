import type { ReactNode, CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePartnerStore } from '../hooks/usePartnerStore';
import '../styles/layout.css';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { t, i18n } = useTranslation();
  const { config } = usePartnerStore();
  const location = useLocation();
  const navigate = useNavigate();

  const isExpenseManager = location.pathname.includes('/expense-manager');

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const handleGoHome = () => {
    navigate(`/${config.id}/dashboard`);
  };

  const handleGoBack = () => {
    navigate(`/${config.id}/dashboard`);
  };

  const navStyle = {
    backgroundColor: config.theme.colors.primary,
    fontFamily: config.theme.typography.fontFamily
  };

  const logoContainerStyle: CSSProperties = {
    height: '48px',
    width: '160px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    cursor: 'pointer',
    flexShrink: 0
  };

  const logoStyle: CSSProperties = {
    height: '100%',
    width: '100%',
    objectFit: 'contain',
    objectPosition: 'left center'
  };

  const linkStyle = {
    color: config.theme.colors.text.onPrimary,
    fontSize: config.theme.typography.sizes.sm
  };

  return (
    <div 
      className="layout" 
      style={{ 
        fontFamily: config.theme.typography.fontFamily,
        backgroundColor: config.theme.backgroundColor,
        minHeight: '100vh'
      }}
    >
      <nav className="navbar" style={navStyle}>
        <div className="navbar-content">
          <div className="navbar-brand" style={logoContainerStyle} onClick={handleGoHome}>
            <img src={config.assets.logo} alt={config.assets.logoAlt} style={logoStyle} />
          </div>
          <div className="navbar-menu">
            <a href={`/${config.id}/expense-manager`} className="nav-link" style={linkStyle}>{t('navbar.expenseManager')}</a>
          </div>
          <div className="navbar-actions">
            <button onClick={toggleLanguage} className="lang-toggle" style={{
              borderColor: config.theme.colors.text.onPrimary,
              color: config.theme.colors.text.onPrimary
            }}>
              {i18n.language === 'es' ? 'EN' : 'ES'}
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content" style={{
        backgroundColor: config.theme.backgroundColor,
        color: config.theme.colors.text.primary
      }}>
        {isExpenseManager && (
          <div style={{ 
            padding: '20px 40px 0',
            marginBottom: '20px'
          }}>
            <button 
              onClick={handleGoBack}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'transparent',
                border: 'none',
                color: config.theme.colors.text.secondary,
                fontSize: config.theme.typography.sizes.sm,
                cursor: 'pointer',
                padding: '8px 0',
                fontFamily: config.theme.typography.fontFamily,
                fontWeight: 500
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = config.theme.colors.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = config.theme.colors.text.secondary;
              }}
            >
              <span style={{ fontSize: '18px' }}>←</span>
              Volver a Mi Alcancía
            </button>
          </div>
        )}
        {children}
      </main>
    </div>
  );
};
