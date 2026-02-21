import type { PartnerConfig } from '../types';
import '../styles/cards.css';

interface BannerCardProps {
  config: PartnerConfig;
}

export const BannerCard = ({ config }: BannerCardProps) => {
  const isMercadoLibre = config.id === 'mercadolibre';
  
  const handleClick = () => {
    if (isMercadoLibre) {
      window.open('https://www.mercadolibre.com', '_blank');
    }
  };

  return (
    <div 
      className="card banner-card"
      onClick={handleClick}
      style={{
        border: `0.5px solid ${config.theme.colors.primary}`,
        backgroundColor: config.theme.colors.primary,
        backgroundImage: config.assets.banner ? `url(${config.assets.banner})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '200px',
        overflow: 'hidden',
        position: 'relative',
        cursor: isMercadoLibre ? 'pointer' : 'default',
        transition: 'transform 0.2s ease'
      }}
      onMouseEnter={(e) => {
        if (isMercadoLibre) {
          e.currentTarget.style.transform = 'scale(1.02)';
        }
      }}
      onMouseLeave={(e) => {
        if (isMercadoLibre) {
          e.currentTarget.style.transform = 'scale(1)';
        }
      }}
    >
      <div style={{ width: '100%', height: '100%' }}></div>
    </div>
  );
};
