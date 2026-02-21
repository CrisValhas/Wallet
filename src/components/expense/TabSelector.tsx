import { useState } from 'react';
import type { PartnerConfig } from '../../types';

interface TabSelectorProps {
  config: PartnerConfig;
  onTabChange: (tab: 'resumen' | 'insights' | 'configuracion') => void;
}

export const TabSelector = ({ config, onTabChange }: TabSelectorProps) => {
  const [activeTab, setActiveTab] = useState<'resumen' | 'insights' | 'configuracion'>('resumen');

  const tabs = [
    { id: 'resumen' as const, label: 'Resumen' },
    { id: 'insights' as const, label: 'Insights' },
    { id: 'configuracion' as const, label: 'Configuración' }
  ];

  const handleTabClick = (tabId: 'resumen' | 'insights' | 'configuracion') => {
    setActiveTab(tabId);
    onTabChange(tabId);
  };

  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      padding: '4px',
      backgroundColor: config.theme.colors.surface,
      borderRadius: '8px',
      marginBottom: '24px'
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => handleTabClick(tab.id)}
          style={{
            flex: 1,
            padding: '12px 24px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: activeTab === tab.id ? config.theme.colors.primary : 'transparent',
            color: activeTab === tab.id ? config.theme.colors.text.onPrimary : config.theme.colors.text.secondary,
            fontSize: config.theme.typography.sizes.sm,
            fontWeight: 600,
            fontFamily: config.theme.typography.fontFamily,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            if (activeTab !== tab.id) {
              e.currentTarget.style.backgroundColor = config.theme.colors.surface;
              e.currentTarget.style.color = config.theme.colors.text.primary;
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== tab.id) {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = config.theme.colors.text.secondary;
            }
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
