# Wallet - White Label Financial Dashboard

Una aplicación web moderna de wallet/billetera digital con funcionalidad de expense manager. Diseñada como white-label permitiendo múltiples partners con configuración personalizada.

## Características

### Dashboard
- **Card de Balance Total**: Visualiza tu saldo actual con moneda configurable
- **Card de Intereses Mensuales**: Gráfico comparativo de movimientos vs intereses generados (7% anual)
- **Historial de Transacciones**: Tabla con últimas transacciones realizadas
- **Información de Billetera**: Detalles de la billetera incluyendo tasa de interés

### Acciones Rápidas
- **Liberar Dinero**: Button para retirar fondos
- **Nuevo Ahorro**: Button para añadir dinero

### Expense Manager
- **Resumen Mensual**: Ingresos netos, gastos totales y ahorros logrados
- **Gráficos Analíticos**:
  - Gráfico de Torta: Distribución de gastos por categoría
  - Gráfico de Línea: Tendencia de ahorros y gastos mes a mes
- **Categorías de Gasto**: Alimentación, Transporte, Entretenimiento, Servicios, Compras, Salud, Otros
- **Recomendaciones Personalizadas**: Comparativa con mes anterior

## White Label

El sistema soporta múltiples partners con configuración independiente desde URL.

### Stack Tecnológico

- **React 18 + TypeScript**: Type-safe UI
- **Vite**: High-speed bundler
- **Zustand**: Lightweight state management
- **React Router v7**: Client-side routing
- **i18next**: Multi-language support (ES/EN)
- **Recharts**: Interactive charts
- **Axios**: HTTP client (ready for backend)

## Quick Start

```bash
npm install
npm run dev
npm run build
```

Acceso:
- Default: http://localhost:5173/
- Partner específico: http://localhost:5173/partner1/

## Proyecto Structure

```
src/
├── components/       # Componentes UI
├── pages/           # Páginas principales
├── config/          # Configuración (i18n, router, partners)
├── services/        # API services
├── hooks/           # Custom hooks
├── mocks/           # Mock data
├── types/           # TypeScript types
├── utils/           # Utilidades
├── locales/         # Traducciones
└── styles/          # Estilos
```

## Mejores Prácticas

✅ Type Safety con TypeScript
✅ Component-based architecture
✅ Responsive Design
✅ Multi-language support (ES/EN)
✅ Mock data para Demo
✅ Ready para backend integration
✅ Performance optimized

## Variables de Entorno

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## License

Propietario - Todos los derechos reservados
