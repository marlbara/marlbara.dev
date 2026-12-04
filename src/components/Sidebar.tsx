import React from 'react';
import { LayoutDashboard, Timer, Smile, Gamepad2, Terminal, Settings } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { SupportDialog } from '@/components/SupportDialog';

export type ActiveTab = 'dashboard' | 'farm' | 'status' | 'database' | 'console' | 'settings';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  isDiscordRunning: boolean | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isDiscordRunning,
}) => {
  const { t } = useI18n();

  const navItems = [
    { id: 'dashboard' as const, label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'farm' as const, label: t('nav.farm'), icon: Timer },
    { id: 'status' as const, label: t('nav.status'), icon: Smile },
    { id: 'database' as const, label: t('nav.database'), icon: Gamepad2 },
    { id: 'console' as const, label: t('nav.console'), icon: Terminal },
    { id: 'settings' as const, label: t('nav.settings'), icon: Settings },
  ];

  return (
    <aside className="w-52 bg-surface-300 flex flex-col justify-between p-4 border-r border-line select-none flex-shrink-0">
      <div className="space-y-6">
        {/* App Brand Header */}
        <div className="flex items-center gap-3 border-b border-line px-2 pb-4">
          <img
            src="/marlbara.png"
            alt=""
            className="h-9 w-9 shrink-0 rounded-[5px] border border-line object-contain"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div>
            <span className="font-mono text-base font-semibold text-foreground">
              marlbara.dev
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isDiscordRunning ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span className="text-[10px] text-neutral-400 font-mono">
                {isDiscordRunning ? t('sidebar.discordOn') : t('sidebar.discordOff')}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1 font-mono">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 border px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-signal/80 bg-surface-100 text-signal-light'
                    : 'border-transparent text-neutral-300 hover:text-white hover:bg-surface-100'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-signal-light' : 'text-neutral-400'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="border-t border-line pt-3 font-mono">
        <SupportDialog />
      </div>
    </aside>
  );
};
