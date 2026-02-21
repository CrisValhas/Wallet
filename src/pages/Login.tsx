import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import { usePartnerStore } from '../hooks/usePartnerStore';

type Mode = 'login' | 'register';

export const Login = () => {
  const { partner } = useParams<{ partner: string }>();
  const navigate = useNavigate();
  const { login, register, loading, error, clearError, isAuthenticated } = useAuthStore();
  const { config } = usePartnerStore();

  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate(`/${partner ?? 'default'}/dashboard`, { replace: true });
    }
  }, [isAuthenticated, navigate, partner]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(email, password, partner);
      }
    } catch {
      // error already set in store
    }
  };

  const primary = config.theme.colors.primary;
  const bg = config.theme.colors.background;
  const surface = config.theme.colors.surface;
  const textPrimary = config.theme.colors.text.primary;
  const textSecondary = config.theme.colors.text.secondary;

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: config.theme.typography.fontFamily,
      padding: '24px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        backgroundColor: '#fff',
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
        padding: '40px 36px',
        border: `1px solid ${surface}`
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          {config.assets.logo && (
            <img
              src={config.assets.logo}
              alt={config.assets.logoAlt}
              style={{ height: '40px', objectFit: 'contain' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          )}
          <h2 style={{ color: textPrimary, marginTop: '12px', fontSize: config.theme.typography.sizes['2xl'], fontWeight: 700 }}>
            {config.name}
          </h2>
        </div>

        {/* Tabs: Login / Register */}
        <div style={{
          display: 'flex',
          background: surface,
          borderRadius: '8px',
          padding: '4px',
          marginBottom: '28px'
        }}>
          {(['login', 'register'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); clearError(); }}
              style={{
                flex: 1,
                padding: '10px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: config.theme.typography.sizes.sm,
                fontWeight: mode === m ? 600 : 400,
                backgroundColor: mode === m ? '#fff' : 'transparent',
                color: mode === m ? primary : textSecondary,
                boxShadow: mode === m ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: config.theme.typography.sizes.sm, color: textSecondary, fontWeight: 500 }}>
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`demo@${partner ?? 'default'}.com`}
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1.5px solid ${surface}`,
                borderRadius: '8px',
                fontSize: config.theme.typography.sizes.base,
                color: textPrimary,
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => (e.target.style.borderColor = primary)}
              onBlur={(e) => (e.target.style.borderColor = surface)}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: config.theme.typography.sizes.sm, color: textSecondary, fontWeight: 500 }}>
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                border: `1.5px solid ${surface}`,
                borderRadius: '8px',
                fontSize: config.theme.typography.sizes.base,
                color: textPrimary,
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => (e.target.style.borderColor = primary)}
              onBlur={(e) => (e.target.style.borderColor = surface)}
            />
          </div>

          {error && (
            <div style={{
              padding: '12px',
              backgroundColor: config.theme.colors.status.error + '15',
              border: `1px solid ${config.theme.colors.status.error}`,
              borderRadius: '8px',
              color: config.theme.colors.status.error,
              fontSize: config.theme.typography.sizes.sm
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '14px',
              backgroundColor: primary,
              color: config.theme.colors.text.onPrimary,
              border: 'none',
              borderRadius: '8px',
              fontSize: config.theme.typography.sizes.base,
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              transition: 'opacity 0.2s',
              marginTop: '4px'
            }}
          >
            {loading ? 'Cargando...' : mode === 'login' ? 'Ingresar' : 'Crear cuenta'}
          </button>
        </form>

        {/* Demo credentials hint */}
        <div style={{
          marginTop: '24px',
          padding: '12px',
          backgroundColor: surface,
          borderRadius: '8px',
          fontSize: config.theme.typography.sizes.xs,
          color: textSecondary,
          lineHeight: '1.6'
        }}>
          <strong>Demo:</strong> demo.{partner ?? 'default'}@test.com / Demo1234!<br />
          <strong>Admin:</strong> admin.{partner ?? 'default'}@test.com / Admin1234!
        </div>
      </div>
    </div>
  );
};
