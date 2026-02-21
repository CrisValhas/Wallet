# Arquitectura de Wallet - White Label

## Visión General

Wallet es una aplicación web white-label de wallet/billetera digital con dashboard financiero y expense manager. La arquitectura está diseñada para soportar múltiples partners con configuración independiente a través de URL.

## Estructura de Carpetas

```
src/
├── components/           # Componentes reutilizables
│   ├── Layout.tsx       # Wrapper principal con navbar
│   ├── BalanceCard.tsx  # Card de balance
│   ├── InterestCard.tsx # Card de intereses + gráfico
│   ├── TransactionsCard.tsx  # Tabla de transacciones
│   └── WalletInfoCard.tsx # Info de billetera
│
├── pages/               # Páginas de la aplicación
│   ├── Dashboard.tsx    # Dashboard principal
│   └── ExpenseManager.tsx # Página de gastos
│
├── config/              # Configuraciones globales
│   ├── i18n.ts         # Setup i18next + idiomas
│   ├── partners.ts     # Configuraciones de partners
│   └── router.tsx      # Rutas y routing
│
├── services/            # Servicios de API
│   └── api.ts          # Mock APIs (estructura para backend real)
│
├── hooks/               # Custom hooks
│   ├── useStore.ts     # Zustand store principal
│   └── usePartnerStore.ts # Store de configuración de partner
│
├── mocks/               # Datos mockeados
│   └── data.ts         # Mock data consistente
│
├── types/               # TypeScript types
│   └── index.ts        # Todas las interfaces y tipos
│
├── utils/               # Funciones utilitarias
│   └── helpers.ts      # Helpers: formateo, colores, cálculos
│
├── locales/             # Traducciones (i18n)
│   ├── es.json        # Español
│   └── en.json        # Inglés
│
├── styles/              # CSS modular
│   ├── layout.css      # Navbar y estructura
│   ├── cards.css       # Estilos de cards
│   ├── dashboard.css   # Dashboard
│   └── expenseManager.css # Expense Manager
│
├── App.tsx              # Componente raíz
├── main.tsx             # Entry point
├── App.css              # Estilos globales
└── index.css            # Reset y estilos base
```

## Flujo de Datos

### 1. White Label Routing
```
URL: /
    ↓
URL: /partner1/
    ↓
PartnerRoute detecta partner en URL
    ↓
usePartnerStore.loadPartnerConfig(partner)
    ↓
Carga configuración desde partners.ts
    ↓
Renderiza componentes con tema del partner
```

### 2. Dashboard Flow
```
Dashboard Page
    ↓
Lee wallet data de useStore
    ↓
Lee partner config de usePartnerStore
    ↓
Renderiza componentes con tema dinámico
    ├── BalanceCard (balance, config.primaryColor)
    ├── InterestCard (gráfico, config.colors)
    ├── TransactionsCard (tabla)
    └── WalletInfoCard (info partner)
```

### 3. i18n Flow
```
main.tsx importa config/i18n.ts
    ↓
i18next inicializa con idioma guardado en localStorage
    ↓
useTranslation() hook en componentes
    ↓
Toggle idioma en navbar
    ↓
Guardar en localStorage
    ↓
Re-render con nuevas traducciones
```

## Stack Tecnológico Detallado

### Frontend Framework
- **React 18**: UI library moderna con hooks
- **TypeScript**: Type safety al 100%
- **Vite**: Build tool ultra-rápido con HMR

### State Management
- **Zustand**: Store lightweight para wallet data
- **React Router Context**: Para partner config

### Internacionalización
- **i18next**: Framework i18n robusto
- **react-i18next**: Hooks de React para i18n
- **JSON files**: Traducciones por idioma

### Data Visualization
- **Recharts**: Componentes de gráficos declarativos
  - Bar charts para intereses vs movimientos
  - Pie charts para distribución de gastos
  - Line charts para tendencias de ahorros

### Utilities
- **Axios**: HTTP client (mock ahora, backend luego)
- **clsx**: Utility para className condicionales
- **date/currency formatting**: Funciones nativas de JS

## Estados Globales

### useStore (Zustand)
```typescript
{
  wallet: WalletState,     // Balance, transacciones, intereses
  loading: boolean,
  error: string | null,
  setWallet: (wallet) => void,
  setLoading: (loading) => void,
  setError: (error) => void
}
```

### usePartnerStore (Zustand)
```typescript
{
  config: PartnerConfig,   // Colores, logos, moneda, empresa
  setConfig: (config) => void,
  loadPartnerConfig: (partnerId) => void
}
```

## Datos Mockeados

### Mock Wallet Data
- Balance: $5250.75
- Annual Rate: 7%
- Total Interest: $367.56
- 6 transacciones recientes

### Mock Monthly Data
- 3 meses de datos históricos
- Ingresos, gastos y ahorros por mes
- Desglose de gastos por categoría

### Partner Configs
- **default**: Tema azul (FinanceHub)
- **partner1**: Tema azul claro (FinanceHub)
- **partner2**: Tema púrpura (MoneyFlow)

## Flujo de Componentes

### Layout Hierarchy
```
App
└── Router
    ├── / (Dashboard)
    │   └── Layout
    │       ├── Navbar
    │       ├── Banner
    │       └── Dashboard Page
    │           └── Cards Grid
    │
    └── /expense-manager (Expense Manager)
        └── Layout
            ├── Navbar
            ├── Banner
            └── ExpenseManager Page
                ├── Month Selector
                ├── Summary Cards
                └── Charts
```

## Características de Cada Página

### Dashboard
1. Balance Card: Saldo total con color del partner
2. Interest Card: Gráfico de barras con intereses
3. Transactions Card: Tabla de últimas 5 transacciones
4. Wallet Info Card: Detalles de la billetera
5. Action Buttons: Liberar dinero y Nuevo ahorro

### Expense Manager
1. Month Selector: Dropdown para seleccionar mes
2. Summary Cards: Ingresos, gastos, ahorros
3. Pie Chart: Distribución de gastos por categoría
4. Line Chart: Tendencia de ahorros mes a mes
5. Recommendations: Lista personalizada basada en mes anterior

## Integraciones Futuras

### Backend Integration
```typescript
// Cambiar en src/services/api.ts
const API_BASE = import.meta.env.VITE_API_BASE_URL

// Entonces usar axios:
axios.get(`${API_BASE}/wallet`)
     .then(res => setWallet(res.data))
```

### Autenticación
- Agregar JWT token en Zustand store
- Proteger rutas con PrivateRoute wrapper
- Agregar logout button en navbar

### Base de Datos
- Backend API completa
- Datos reales por usuario
- Historial de transacciones persistente

## Performance Optimizations

✅ Code splitting automático por Vite
✅ Lazy loading de páginas con React.lazy()
✅ Memoización de componentes (React.memo)
✅ CSS modular sin bloat global
✅ Mock data sin llamadas de red en demo

## Seguridad

✅ TypeScript para type safety
✅ Input validation en formularios (futuro)
✅ HTTPS solo en producción
✅ CSRF protection (futuro)
✅ Rate limiting en API (futuro)

## Testing (Próximo)

- Vitest para unit tests
- React Testing Library para componentes
- Cypress para e2e testing
- Coverage target: 80%+

## Deployment

### Development
```bash
npm run dev
# http://localhost:5173
```

### Production Build
```bash
npm run build
# Creates optimized dist/ folder
npm run preview
# Preview build locally
```

### Hosting Suggestions
- Vercel (optimal para Vite)
- Netlify
- AWS S3 + CloudFront
- Docker container

## Convenciones de Código

✅ Componentes: PascalCase, exported named exports
✅ Funciones: camelCase, exported default o named
✅ Types: PascalCase, prefijo I para interfaces (futuro)
✅ Constantes: UPPER_SNAKE_CASE
✅ Archivos: kebab-case para utilidades, PascalCase para componentes
✅ Colores: CSS variables en theme
✅ Traducciones: Dot notation anidada

## Palabras Clave

White Label, Wallet, Dashboard, Expense Manager, i18n, Zustand, Recharts, TypeScript, Vite, React Router, Multi-tenant
