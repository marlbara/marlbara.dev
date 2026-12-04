import React, { useEffect, useMemo, useState } from 'react';
import { Sidebar, type ActiveTab } from '@/components/Sidebar';
import { DashboardView } from '@/components/DashboardView';
import { FarmView } from '@/components/FarmView';
import { FakeStatusView } from '@/components/FakeStatusView';
import { DatabaseView } from '@/components/DatabaseView';
import { ConsoleView } from '@/components/ConsoleView';
import { SettingsView } from '@/components/SettingsView';
import { useDiscordStatus } from '@/hooks/useDiscordStatus';
import { useSpooferEvents } from '@/hooks/useSpooferEvents';
import { useI18n } from '@/i18n/I18nProvider';
import type { SpooferConfig } from '@/types/spoofer';

const EXCLUDE_ADULT_KEY = 'mimic.exclude_adult';

function readExcludeAdult(): boolean {
  try {
    return localStorage.getItem(EXCLUDE_ADULT_KEY) === 'true';
  } catch {
    return false;
  }
}

export const App: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isFarmRun, setIsFarmRun] = useState(false);
  const [config, setConfig] = useState<SpooferConfig>(() => ({
    limit: null,
    batch_size: 8,
    hold_duration_secs: 15,
    skip_previously_spoofed: true,
    // Native OS games only by default; other categories require the beta opt-in.
    spoof_mode: 'process_only',
    beta_enabled: false,
    cooldown_enabled: true,
    cooldown_every_n_batches: 25,
    cooldown_seconds: 30,
    jitter_enabled: false,
    exclude_adult: readExcludeAdult(),
  }));

  // The 18+ checkbox is remembered between launches.
  useEffect(() => {
    try {
      localStorage.setItem(EXCLUDE_ADULT_KEY, String(Boolean(config.exclude_adult)));
    } catch {
      // storage unavailable: the choice just lasts for this session
    }
  }, [config.exclude_adult]);

  const {
    isRunning: isDiscordRunning,
    refetch: recheckDiscord,
  } = useDiscordStatus();

  const {
    status,
    errorMessage,
    tickData,
    logs,
    totalDatabaseGames,
    processGamesCount,
    rpcGamesCount,
    historyCount,
    historyProcessCount,
    historyRpcCount,
    isFetchingDatabase,
    actions,
  } = useSpooferEvents();

  // With beta off only native OS games may run, no matter what was picked earlier.
  const effectiveConfig = useMemo<SpooferConfig>(
    () => ({
      ...config,
      spoof_mode: config.beta_enabled ? config.spoof_mode : 'process_only',
    }),
    [config]
  );

  // Load database on start if empty
  useEffect(() => {
    actions.fetchGames();
  }, []);

  const handleStart = () => {
    setIsFarmRun(false);
    actions.start(effectiveConfig);
  };

  const handleStartFarm = (gameIds: string[], durationSecs: number | null) => {
    setIsFarmRun(true);
    actions.start({
      ...effectiveConfig,
      farm_game_ids: gameIds,
      farm_duration_secs: durationSecs,
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground select-none font-sans">
      {/* Left Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isDiscordRunning={isDiscordRunning}
      />

      {/* Main Content Workspace */}
      <main className="workspace-grid flex-1 flex flex-col px-5 pb-4 pt-4 overflow-hidden min-w-0 bg-background">
        {activeTab === 'dashboard' && (
          <h1 className="mb-3 shrink-0 border-b border-line pb-2 font-mono text-lg font-semibold uppercase tracking-wide text-foreground">
            {t('nav.dashboard')}
          </h1>
        )}
        {errorMessage && (
          <div className="mb-3 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center justify-between">
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex-1 overflow-hidden">
          {activeTab === 'dashboard' && (
            <DashboardView
              status={status}
              tickData={tickData}
              totalAvailableGames={totalDatabaseGames}
              processGamesCount={processGamesCount}
              rpcGamesCount={rpcGamesCount}
              historyCount={historyCount}
              historyProcessCount={historyProcessCount}
              historyRpcCount={historyRpcCount}
              logs={logs}
              config={effectiveConfig}
              onConfigChange={setConfig}
              onOpenSettings={() => setActiveTab('settings')}
              onStart={handleStart}
              onPause={actions.pause}
              onResume={actions.resume}
              onStop={actions.stop}
            />
          )}

          {activeTab === 'farm' && (
            <FarmView
              status={status}
              tickData={tickData}
              isFarmRun={isFarmRun}
              isBetaEnabled={Boolean(config.beta_enabled)}
              excludeAdult={Boolean(config.exclude_adult)}
              isFetching={isFetchingDatabase}
              onStart={handleStartFarm}
              onStop={actions.stop}
            />
          )}

          {activeTab === 'status' && (
            <FakeStatusView
              excludeAdult={Boolean(config.exclude_adult)}
              isFetching={isFetchingDatabase}
            />
          )}

          {activeTab === 'database' && (
            <DatabaseView
              onRefresh={() => actions.fetchGames(true)}
              isFetching={isFetchingDatabase}
              historyCount={historyCount}
            />
          )}

          {activeTab === 'console' && (
            <ConsoleView logs={logs} onClear={actions.clearLogs} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              config={config}
              onConfigChange={setConfig}
              historyCount={historyCount}
              onClearHistory={actions.clearHistory}
              onExportHistory={actions.exportHistory}
              onImportHistory={actions.importHistory}
              isDiscordRunning={isDiscordRunning}
              onRecheckDiscord={recheckDiscord}
            />
          )}
        </div>
      </main>

    </div>
  );
};

export default App;
