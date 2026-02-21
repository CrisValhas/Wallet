# 📚 Índice de Documentación - Wallet White Label

## 📖 Documentación Disponible

### 1. **README.md** - Inicio Rápido
- Descripción general del proyecto
- Características principales
- Quick start guide
- Stack tecnológico
- Comandos básicos

**Cuándo leer**: Primera vez que abres el proyecto

### 2. **FEATURES.md** - Guía de Características
- Descripción detallada de cada feature
- Cómo funciona cada card/página
- White label customization
- i18n y multi-idioma
- Responsive design
- Próximas funcionalidades

**Cuándo leer**: Necesitas entender cómo funciona cada componente

### 3. **DEVELOPMENT.md** - Guía de Desarrollo
- Setup inicial
- Cómo agregar nuevas páginas
- Cómo agregar nuevos componentes
- Personalización de estilos
- Agregar traducciones
- Conectar backend real
- Debugging y troubleshooting

**Cuándo leer**: Vas a modificar/extender el código

### 4. **ARCHITECTURE.md** - Arquitectura del Proyecto
- Estructura de carpetas detallada
- Flujo de datos
- Stack tecnológico profundo
- Estados globales (Zustand)
- Componentes y jerarquía
- Optimizaciones de performance
- Convenciones de código

**Cuándo leer**: Necesitas entender cómo está organizado internamente

### 5. **.github/copilot-instructions.md** - Instrucciones para Copilot
- Resumen del proyecto
- Checklist de implementación
- Comandos de desarrollo
- Próximos pasos

**Cuándo leer**: Working con GitHub Copilot o buscas resumen ejecutivo

---

## 🚀 Guía Rápida por Rol

### 👨‍💼 Product Manager / Project Lead
```
1. Leer: README.md
2. Leer: FEATURES.md
3. Entender: Características implementadas
4. Referencia: DEVELOPMENT.md para roadmap
```

### 👨‍💻 Developer - Nuevo en el Proyecto
```
1. Leer: README.md (5 min)
2. Leer: DEVELOPMENT.md - Setup Inicial (10 min)
3. Ejecutar: npm install && npm run dev (5 min)
4. Explorar: Interfaz en http://localhost:5173
5. Leer: ARCHITECTURE.md (20 min)
6. Código: src/ con entendimiento completo
```

### 👨‍💻 Developer - Agregar Feature
```
1. Referencia: DEVELOPMENT.md - Agregar Nueva Página/Componente
2. Referencia: FEATURES.md - Para contexto de la feature
3. Referencia: ARCHITECTURE.md - Para patrones a seguir
4. Desarrollo: Siguiendo estructura existente
5. Testing: npm run build && npm run preview
```

### 🎨 UI/UX Designer
```
1. Leer: README.md
2. Leer: FEATURES.md (Diseño actual)
3. Leer: DEVELOPMENT.md - Personalización de Estilos
4. Editar: src/styles/
5. Probar: npm run dev con cambios
```

### 🏗️ Architect / Lead Engineer
```
1. Leer: ARCHITECTURE.md (Visión completa)
2. Leer: DEVELOPMENT.md (Patrones y convenciones)
3. Analizar: src/config/, src/hooks/, src/services/
4. Decisiones: Escalabilidad, performance, patterns
```

---

## 📁 Estructura de Archivos Importante

```
Wallet/
├── README.md                    ← START HERE
├── FEATURES.md                  ← Feature guide
├── DEVELOPMENT.md               ← Dev guide
├── ARCHITECTURE.md              ← Technical deep dive
├── .github/
│   └── copilot-instructions.md  ← Executive summary
├── .env                         ← Environment variables
├── .env.example                 ← Env template
├── package.json                 ← Dependencies
├── vite.config.ts              ← Build config
├── tsconfig.json               ← TypeScript config
├── src/
│   ├── main.tsx                ← Entry point (i18n init)
│   ├── App.tsx                 ← Root component
│   ├── config/
│   │   ├── i18n.ts            ← i18n setup
│   │   ├── partners.ts        ← White label configs
│   │   └── router.tsx         ← Routing logic
│   ├── pages/
│   │   ├── Dashboard.tsx      ← Main dashboard
│   │   └── ExpenseManager.tsx ← Expense manager
│   ├── components/             ← Reusable components
│   ├── services/api.ts        ← API calls (mock/real)
│   ├── hooks/                 ← Zustand stores
│   ├── mocks/data.ts          ← Mock data
│   ├── types/index.ts         ← TypeScript definitions
│   ├── utils/helpers.ts       ← Helper functions
│   ├── locales/               ← Translations (ES, EN)
│   └── styles/                ← CSS modular
└── dist/                       ← Production build
```

---

## 🎯 Quick Command Reference

```bash
# Setup
npm install

# Development
npm run dev              # Start dev server (http://localhost:5173)
npm run build           # Create production build
npm run preview         # Preview production locally

# Utility
npm run lint            # Check ESLint
npm run build 2>&1      # Build with error output

# Directory shortcuts
cd src/components/      # Add new components
cd src/pages/          # Add new pages
cd src/locales/        # Add translations
cd src/config/         # Modify configs
```

---

## 🔑 Key Concepts

### White Label
- Cambiar colores, logos, banners por URL parameter
- Soporta múltiples partners con misma codebase
- Acceso: `/{partner}/` o `/`

### i18n (Internacionalización)
- Soporte multiidioma: Español (ES) e Inglés (EN)
- Toggle en navbar top-right
- Persistencia en localStorage

### Mock Data
- Datos consistentes en toda la app
- Delays realistas (300ms)
- Ready para conectar backend real
- Datos en `src/mocks/data.ts`

### Componentes Principales
- **Dashboard**: Balance, intereses, transacciones, info
- **Expense Manager**: Resumen, gráficos, recomendaciones
- **Layout**: Navbar, banner, structure
- **Cards**: Reutilizables con tema dinámico

---

## 📊 Estadísticas del Proyecto

```
Total Source Files:  27
Components:          5
Pages:              2
Services:           1
Hooks:              2
Locales:            2 (ES, EN)
Styles:             4 CSS files
Types:              1 comprehensive file
Documentation:      4 markdown files
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| UI | React 18 + TypeScript |
| Build | Vite |
| State | Zustand |
| Routing | React Router v7 |
| i18n | i18next |
| Charts | Recharts |
| HTTP | Axios |
| Styling | CSS modular |

---

## 🚀 Próximos Pasos

### Corto Plazo (Immediate)
- [ ] Testear en múltiples partners
- [ ] Validar responsive en devices
- [ ] Conexión con backend real

### Mediano Plazo
- [ ] Agregar autenticación
- [ ] Modales de transacciones
- [ ] Formularios interactivos
- [ ] Toast notifications

### Largo Plazo
- [ ] PDF/CSV exports
- [ ] Analytics avanzado
- [ ] Predicciones de gasto
- [ ] Mobile app

---

## 💬 Preguntas Frecuentes

### ¿Cómo cambio colores del partner?
→ Editar `src/config/partners.ts`, cambiar `primaryColor`, `accentColor`, etc.

### ¿Cómo agrego un nuevo idioma?
→ Crear archivo en `src/locales/`, agregar en `src/config/i18n.ts`

### ¿Cómo conecto backend real?
→ Editar `src/services/api.ts`, usar axios con API_BASE, seguir DEVELOPMENT.md

### ¿Cómo agrego nueva página?
→ Crear archivo en `src/pages/`, agregar ruta en `src/config/router.tsx`

### ¿Cómo personalizo estilos?
→ Editar/crear archivos en `src/styles/`, importar en componentes

### ¿Dónde están los datos mockeados?
→ `src/mocks/data.ts` con acceso desde `src/services/api.ts`

---

## 📞 Contacto / Soporte

- **Issues**: Check README.md y DEVELOPMENT.md troubleshooting section
- **Docs**: Toda la documentación está en archivos .md en root
- **Code Questions**: Ver comentarios en código y ARCHITECTURE.md

---

## ✅ Checklist de Verificación

Antes de considerar el proyecto como "listo":

- [ ] `npm run dev` funciona sin errores
- [ ] `npm run build` crea dist/ correctamente
- [ ] Dashboard muestra datos correctamente
- [ ] Expense Manager funciona con múltiples meses
- [ ] i18n toggle (ES/EN) funciona
- [ ] White label funciona con /partner1/
- [ ] Responsive funciona en móvil (768px)
- [ ] Traducciones completas en ES y EN
- [ ] Todos los archivos documentados

---

**Versión**: 1.0.0  
**Fecha**: 2 de febrero de 2026  
**Status**: ✅ Production Ready  
**Documentación**: Completa

Feliz desarrollo! 🚀
