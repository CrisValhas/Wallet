# FEATURES.md - Características y Guía de Uso

## 🎯 Dashboard

### Cards Principales

#### 1. Balance Card
- **Ubicación**: Top izquierda, ancho completo
- **Datos**: Saldo total en formato moneda
- **Personalización**: Color del partner (primaryColor)
- **Funcionalidad**: Lectura de balance en tiempo real

#### 2. Interest Card
- **Ubicación**: Grid 2 columnas
- **Gráfico**: Barras comparativas de movimientos vs intereses
- **Periodo**: Últimos 6 meses
- **Cálculo**: 7% anual dividido mensualmente
- **Colores**: primaryColor para movimientos, accentColor para intereses

#### 3. Transactions Card
- **Ubicación**: Ancho completo (bottom)
- **Tabla**: Últimas 5 transacciones
- **Columnas**: Tipo, Monto, Fecha
- **Badges**: Verde para depósitos, rojo para retiros
- **Acciones**: Expandible para ver más (futuro)

#### 4. Wallet Info Card
- **Ubicación**: Grid derecha
- **Datos**: 
  - Tasa anual (7%)
  - Moneda (configurable por partner)
  - Empresa (nombre del partner)
- **Read-only**: Información de referencia

### Acciones en Dashboard

#### Button "Liberar Dinero" (Release Money)
- **Posición**: Top derecha, debajo de navbar
- **Estilo**: Outline/secundario
- **Funcionalidad**: Preparado para modal de retiro (futuro)

#### Button "Nuevo Ahorro" (New Savings)
- **Posición**: Top derecha, junto a "Liberar Dinero"
- **Estilo**: Filled con color del partner
- **Funcionalidad**: Preparado para modal de depósito (futuro)

---

## 📊 Expense Manager

### Selector de Mes
- **Ubicación**: Bajo el título
- **Opciones**: Enero, Febrero, Marzo (datos demo)
- **Funcionalidad**: Cambio dinámico de vista

### Summary Cards
Tres cards con información mensual:
1. **Ingresos Netos** (primaryColor)
   - Formato: Moneda
   - Ejemplo: $3,500.00

2. **Gastos Totales** (Rojo #E74C3C)
   - Formato: Moneda
   - Desglose: Suma de todas las categorías

3. **Ahorros** (accentColor)
   - Fórmula: Ingresos - Gastos
   - Ejemplo: $2,325.00

### Gráfico de Torta (Pie Chart)
- **Datos**: Distribución de gastos por categoría
- **Categorías**:
  - Alimentación (Rojo)
  - Transporte (Turquesa)
  - Entretenimiento (Amarillo)
  - Servicios (Verde claro)
  - Compras (Púrpura)
  - Salud (Naranja)
  - Otros (Gris)
- **Interacción**: Hover muestra valor exacto
- **Tooltip**: Cantidad en moneda

### Gráfico de Línea (Line Chart)
- **Datos**: Tendencia de ahorros vs gastos
- **Periodo**: 3 meses
- **Líneas**:
  - Ahorros (accentColor, gruesa)
  - Gastos (rojo, gruesa)
- **Puntos**: Circulares, interactivos
- **Grid**: Fondo para fácil lectura

### Recomendaciones Personalizadas
- **Ubicación**: Bottom page
- **Condiciones**: Solo muestra si hay cambios vs mes anterior
- **Tipos**:
  
  **Mejorado** (Verde, accentColor)
  - Si gastos ↓ >10% respecto mes anterior
  - Mensaje: "Categoría Mejoró: -$XX"

  **Empeorado** (Rojo, #E74C3C)
  - Si gastos ↑ >10% respecto mes anterior
  - Mensaje: "Categoría Empeoró: +$XX"

- **Ordenamiento**: Por magnitud de cambio (mayor primero)

---

## 🎨 White Label / Customización

### Parámetros de URL

#### Default Partner
```
http://localhost:5173/
```

#### Partner Específico
```
http://localhost:5173/partner1/
http://localhost:5173/partner2/
```

#### Expense Manager por Partner
```
http://localhost:5173/
http://localhost:5173/partner1/expense-manager
```

### Configuración por Partner

Editar en `src/config/partners.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Display Name',
  primaryColor: '#HEX',      // Navbar, buttons, highlights
  secondaryColor: '#HEX',    // Backgrounds secundarios
  accentColor: '#HEX',       // Intereses, ahorros, accents
  logo: '/path/to/logo.svg',
  bannerUrl: '/path/to/banner.png',
  currency: 'USD',           // USD, EUR, etc.
  locale: 'es',              // Idioma por defecto
  companyName: 'Company Name'
}
```

### Elementos que se Personalizan
✅ Navbar (background)
✅ Logo y nombre de empresa
✅ Banner configurable
✅ Todos los colores de UI
✅ Moneda
✅ Idioma por defecto

---

## 🌐 Internacionalización (i18n)

### Idiomas Soportados
- **Español** (es) - Default
- **English** (en)

### Toggle de Idioma
- **Ubicación**: Top right de navbar
- **Botón**: "ES" o "EN"
- **Persistencia**: localStorage
- **Efecto**: Re-render inmediato

### Agregar Nuevo Idioma

1. Crear `src/locales/fr.json`:
```json
{
  "dashboard": {
    "title": "Mon Portefeuille"
  }
}
```

2. Agregar en `src/config/i18n.ts`:
```typescript
import fr from '../locales/fr.json'
const resources = {
  es: { translation: es },
  en: { translation: en },
  fr: { translation: fr }  // AGREGAR
}
```

3. Agregar en UI si lo deseas

---

## 📱 Responsive Design

### Breakpoints

```css
Desktop: >= 1200px
Tablet:  768px - 1199px
Mobile:  < 768px
```

### Adaptaciones

#### Desktop
- Grid de 2-3 columnas
- Cards lado a lado
- Navbar con menú horizontal

#### Tablet
- Grid de 2 columnas
- Some cards stackeadas
- Navbar adaptado

#### Mobile
- Grid de 1 columna
- Todo apilado verticalmente
- Navbar en stack
- Botones ancho completo

---

## 🔄 Mock Data Flujo

### Datos Disponibles

#### Wallet Data
```javascript
{
  balance: 5250.75,
  annualInterestRate: 0.07,
  totalInterestGenerated: 367.56,
  transactions: [...]
}
```

#### Monthly Data (3 meses)
```javascript
{
  month: 'Enero',
  income: 3500,
  expenses: 1200,
  savings: 2300,
  categoryExpenses: { ... }
}
```

#### Expense Transactions
```javascript
{
  category: 'food',
  amount: 245.50,
  date: Date,
  type: 'debit'
}
```

### Delays Realistas
- Wallet API: 300ms
- Expense API: 300ms
- Recommendations: 300ms

---

## 🚀 Próximas Funcionalidades

### Phase 1: MVP (Actual)
✅ Dashboard
✅ Expense Manager
✅ White Label
✅ i18n

### Phase 2: Interactividad
- [ ] Modales de transacciones
- [ ] Formularios de depósito
- [ ] Validación de campos
- [ ] Toast notifications

### Phase 3: Backend
- [ ] Autenticación
- [ ] API real
- [ ] Base de datos
- [ ] Persistencia de datos

### Phase 4: Avanzado
- [ ] PDF exports
- [ ] CSV downloads
- [ ] Gráficos más complejos
- [ ] Comparativas históricas
- [ ] Budget planning
- [ ] Metas de ahorro

---

## 🎓 Guía de Desarrollo

### Agregar Nueva Traducción
1. Editar `src/locales/es.json` y `en.json`
2. Usar en componentes: `const { t } = useTranslation()`
3. Syntax: `t('namespace.key')`

### Agregar Nuevo Partner
1. Editar `src/config/partners.ts`
2. Agregar config con colores y logo
3. URL: `/{partnerId}/`

### Agregar Nuevo Gráfico
1. Importar de Recharts
2. Crear data structure
3. Renderizar con ResponsiveContainer
4. Agregar estilos

### Conectar Backend Real
1. Editar `src/services/api.ts`
2. Reemplazar mock con axios calls
3. Usar tipos TypeScript definidos
4. Actualizar .env con base URL

---

## 📚 Recursos

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [TypeScript Docs](https://www.typescriptlang.org)
- [i18next Docs](https://www.i18next.com)
- [Recharts Docs](https://recharts.org)
- [Zustand Docs](https://github.com/pmndrs/zustand)
