# DEVELOPMENT.md - Guía de Desarrollo

## 🛠️ Setup Inicial

### 1. Requisitos
- Node.js v20.19+ o v22.12+
- npm o yarn
- Git (opcional)

### 2. Instalación

```bash
cd Wallet
npm install
```

### 3. Variables de Entorno

```bash
# Copiar y editar si es necesario
cp .env.example .env
```

Contenido de `.env`:
```
VITE_API_BASE_URL=http://localhost:3000/api
```

---

## 🚀 Comandos Principales

### Desarrollo Local
```bash
npm run dev
```
- Puerto: http://localhost:5173
- Hot reload habilitado
- Acceso: `http://localhost:5173/` o `http://localhost:5173/partner1/`

### Build Producción
```bash
npm run build
```
- Crea carpeta `dist/`
- Optimizado y minificado
- Ready para deploy

### Preview del Build
```bash
npm run preview
```
- Sirve el build localmente
- Simula producción
- Puerto: http://localhost:5173

### Lint (Verificar código)
```bash
npm run lint
```
- Verifica ESLint
- Detecta errores estilo

---

## 📁 Estructura de Carpetas - Qué Cambiar

### Agregar Nueva Página

1. Crear archivo en `src/pages/`:
```typescript
// src/pages/MyPage.tsx
import { useTranslation } from 'react-i18next';
import { usePartnerStore } from '../hooks/usePartnerStore';

export const MyPage = () => {
  const { t } = useTranslation();
  const { config } = usePartnerStore();
  
  return (
    <div>
      <h1>{t('mypage.title')}</h1>
    </div>
  );
};
```

2. Agregar ruta en `src/config/router.tsx`:
```typescript
<Route path="/:partner?/my-page" element={<PartnerRoute><Layout><MyPage /></Layout></PartnerRoute>} />
```

3. Agregar traducciones en `src/locales/es.json`:
```json
{
  "mypage": {
    "title": "Mi Página"
  }
}
```

### Agregar Nuevo Componente

1. Crear en `src/components/`:
```typescript
// src/components/MyComponent.tsx
import { usePartnerStore } from '../hooks/usePartnerStore';
import '../styles/mycomponent.css';

export const MyComponent = () => {
  const { config } = usePartnerStore();
  
  return (
    <div style={{ color: config.primaryColor }}>
      Componente
    </div>
  );
};
```

2. Usar en páginas:
```typescript
import { MyComponent } from '../components/MyComponent';

export const MyPage = () => {
  return <MyComponent />;
};
```

### Agregar Nuevo Partner

1. Editar `src/config/partners.ts`:
```typescript
const partnersConfig: Record<string, PartnerConfig> = {
  // ... existing
  partner3: {
    id: 'partner3',
    name: 'NewPartner',
    primaryColor: '#00FF00',
    secondaryColor: '#F0FFF0',
    accentColor: '#FF0000',
    logo: '/assets/logos/partner3-logo.svg',
    currency: 'EUR',
    locale: 'es',
    companyName: 'New Partner Inc'
  }
};
```

2. Acceder en URL: `http://localhost:5173/partner3/`

### Agregar Tipo TypeScript

1. Editar `src/types/index.ts`:
```typescript
export interface MyType {
  id: string;
  name: string;
  value: number;
}
```

2. Usar en componentes:
```typescript
import type { MyType } from '../types';

const MyComponent = (props: MyType) => {
  // ...
};
```

---

## 🎨 Personalización de Estilos

### Agregar Nuevos Estilos

1. Crear archivo CSS en `src/styles/`:
```css
/* src/styles/mynewstyle.css */
.my-component {
  padding: 20px;
  border-radius: 12px;
  background: white;
}

@media (max-width: 768px) {
  .my-component {
    padding: 10px;
  }
}
```

2. Importar en componente:
```typescript
import '../styles/mynewstyle.css';
```

### Usar Colores del Partner

```typescript
// Acceder a colores dinámicos
const { config } = usePartnerStore();

return <div style={{ backgroundColor: config.primaryColor }} />;
```

---

## 🌐 Traducciones

### Agregar Nueva Clave

1. **Español** (`src/locales/es.json`):
```json
{
  "myfeature": {
    "title": "Mi Característica",
    "description": "Descripción"
  }
}
```

2. **Inglés** (`src/locales/en.json`):
```json
{
  "myfeature": {
    "title": "My Feature",
    "description": "Description"
  }
}
```

3. **Usar en Componente**:
```typescript
const { t } = useTranslation();

return <h1>{t('myfeature.title')}</h1>;
```

---

## 📊 Mock Data

### Cambiar Datos Mock

Editar `src/mocks/data.ts`:

```typescript
export const mockWallet: WalletState = {
  balance: 10000,  // Cambiar aquí
  annualInterestRate: 0.07,
  // ...
};
```

### Agregar Nueva API Mock

Editar `src/services/api.ts`:

```typescript
export const myApi = {
  myEndpoint: (): Promise<ApiResponse<MyType>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: { /* tu data */ },
          status: 'success'
        });
      }, 300);
    });
  }
};
```

---

## 🔌 Conectar Backend Real

### Paso 1: Actualizar URL Base

`.env`:
```
VITE_API_BASE_URL=http://tu-backend.com/api
```

### Paso 2: Crear Llamadas Reales

`src/services/api.ts`:
```typescript
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const walletApi = {
  getWallet: async (): Promise<ApiResponse<WalletState>> => {
    const response = await axios.get(`${API_BASE}/wallet`);
    return response.data;
  }
};
```

### Paso 3: Usar en Componentes

```typescript
import { walletApi } from '../services/api';

export const Dashboard = () => {
  const { setWallet, setLoading } = useStore();

  useEffect(() => {
    setLoading(true);
    walletApi.getWallet()
      .then(res => setWallet(res.data))
      .finally(() => setLoading(false));
  }, []);

  return <div>...</div>;
};
```

---

## 🐛 Debugging

### Errores Comunes

#### "Cannot find module"
```
✗ Verificar path del import
✓ Usar rutas relativas: '../'
✓ Sin extensión: 'file' no 'file.ts'
```

#### "Type error"
```
✗ Verificar tipos en src/types/index.ts
✓ Usar type imports: import type { Type }
✓ Revisar que las interfaces matcheen
```

#### "Componente no renderiza"
```
✗ Verificar Route en router.tsx
✓ Usar <Layout> wrapper correctamente
✓ Revisar useTranslation() implementado
```

### Console Logs Útiles

```typescript
console.log('Partner config:', usePartnerStore().config);
console.log('Wallet data:', useStore().wallet);
console.log('Current language:', i18n.language);
```

---

## 🧪 Testing (Próximo)

### Setup Vitest
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### Ejemplo Test
```typescript
// src/components/BalanceCard.test.tsx
import { render, screen } from '@testing-library/react';
import { BalanceCard } from './BalanceCard';

test('renders balance amount', () => {
  render(<BalanceCard balance={1000} />);
  expect(screen.getByText(/\$1,000/)).toBeInTheDocument();
});
```

---

## 📦 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag dist/ folder a Netlify
```

### Docker
```dockerfile
FROM node:20
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 🔑 Key Files

| Archivo | Propósito |
|---------|-----------|
| `src/main.tsx` | Entry point, i18n init |
| `src/App.tsx` | Componente raíz |
| `src/config/router.tsx` | Rutas y routing |
| `src/config/i18n.ts` | i18n configuration |
| `src/config/partners.ts` | Partner configs |
| `src/services/api.ts` | API calls (mock/real) |
| `src/hooks/useStore.ts` | Estado global |
| `src/mocks/data.ts` | Mock data |
| `src/types/index.ts` | TypeScript types |
| `.env` | Variables de entorno |

---

## 📚 Recursos Útiles

- **React Docs**: https://react.dev
- **Vite Guide**: https://vitejs.dev/guide/
- **i18next**: https://www.i18next.com/overview/getting-started
- **Recharts**: https://recharts.org/guide
- **TypeScript**: https://www.typescriptlang.org/docs/

---

## 💡 Tips & Best Practices

✅ Siempre crear tipos antes de desarrollar
✅ Usar `usePartnerStore` para colores dinámicos
✅ Mantener mock data consistente
✅ Agregar traducciones simultáneamente (ES + EN)
✅ Comitear cambios pequeños y frecuentes
✅ Testear en múltiples partners
✅ Mobile-first en CSS
✅ Lazy load componentes grandes (futuro)

---

## 🚨 Troubleshooting

### Problema: "npm run dev" no funciona
```bash
# Solución: Limpiar y reinstalar
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problema: Port 5173 en uso
```bash
# Solución: Cambiar puerto en vite.config.ts
export default {
  server: { port: 3000 }
}
```

### Problema: Hot reload no funciona
```bash
# Solución: Reiniciar servidor
CTRL+C
npm run dev
```

---

¡Listo para desarrollar! 🎉
