import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { PartnerListItem } from '../types';
import { partnersApi } from '../services/api';

export const Welcome = () => {
  const navigate = useNavigate();
  const [partners, setPartners] = useState<PartnerListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    partnersApi
      .getAll()
      .then(setPartners)
      .catch(() => setError('No se pudo conectar con el servidor. Reintentá más tarde.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (partner: PartnerListItem) => {
    navigate(`/${partner.id}/login`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F3F4F6',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 16px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 700,
          color: '#111827',
          margin: '0 0 8px'
        }}>
          Bienvenido
        </h1>
        <p style={{ fontSize: '16px', color: '#6B7280', margin: 0 }}>
          Seleccioná tu billetera para continuar
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{
              width: '220px', height: '200px',
              borderRadius: '16px',
              backgroundColor: '#E5E7EB',
              animation: 'pulse 1.5s ease-in-out infinite'
            }} />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{
          backgroundColor: '#FEF2F2',
          border: '1px solid #FECACA',
          borderRadius: '12px',
          padding: '20px 28px',
          color: '#DC2626',
          fontSize: '15px',
          maxWidth: '400px',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}

      {/* Partner grid */}
      {!loading && !error && (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          justifyContent: 'center',
          maxWidth: '960px'
        }}>
          {partners.map((partner) => {
            const isHovered = hoveredId === partner.id;
            return (
              <button
                key={partner.id}
                onClick={() => handleSelect(partner)}
                onMouseEnter={() => setHoveredId(partner.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  width: '220px',
                  padding: '28px 20px',
                  borderRadius: '16px',
                  border: `2px solid ${isHovered ? partner.primaryColor : 'transparent'}`,
                  backgroundColor: isHovered ? '#FFFFFF' : '#FFFFFF',
                  boxShadow: isHovered
                    ? `0 8px 32px ${partner.primaryColor}33`
                    : '0 2px 12px rgba(0,0,0,0.08)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  transition: 'all 0.18s ease',
                  transform: isHovered ? 'translateY(-4px)' : 'none'
                }}
              >
                {/* Logo or colored initial */}
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    style={{
                      height: '56px',
                      width: 'auto',
                      maxWidth: '160px',
                      objectFit: 'contain'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div style={{
                    width: '56px', height: '56px',
                    borderRadius: '14px',
                    backgroundColor: partner.primaryColor,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '24px', fontWeight: 700, color: '#FFFFFF'
                  }}>
                    {partner.name.charAt(0)}
                  </div>
                )}

                {/* Name & company */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#111827',
                    marginBottom: '4px'
                  }}>
                    {partner.appName || partner.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#9CA3AF' }}>
                    {partner.companyName}
                  </div>
                </div>

                {/* Mode + currency badge */}
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    backgroundColor: `${partner.primaryColor}18`,
                    color: partner.primaryColor
                  }}>
                    {partner.mode}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    backgroundColor: '#F3F4F6',
                    color: '#6B7280'
                  }}>
                    {partner.currency}
                  </span>
                </div>

                {/* CTA */}
                <div style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '8px',
                  backgroundColor: isHovered ? partner.primaryColor : '#F9FAFB',
                  color: isHovered ? '#FFFFFF' : '#6B7280',
                  fontSize: '13px',
                  fontWeight: 500,
                  transition: 'all 0.18s ease',
                  textAlign: 'center'
                }}>
                  Ingresar →
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Pulse animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
};
