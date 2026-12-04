import { Copy, HeartHandshake, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/I18nProvider';

const DISCORD_USERNAME = '@marlbaragold';
const TRON_ADDRESS = 'TGwFL7RP8BhNUpEbZuuj88waq7Dycdhunn';

export function SupportDialog() {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [feedback, setFeedback] = useState<'copied' | 'copyError' | null>(null);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback('copied');
    } catch {
      setFeedback('copyError');
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        className="w-full justify-start px-3 font-mono text-xs"
        aria-haspopup="dialog"
        onClick={() => {
          setFeedback(null);
          dialog.current?.showModal();
        }}
      >
        <HeartHandshake aria-hidden="true" className="h-4 w-4" />
        {t('support.title')}
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby="support-title"
        className="m-auto w-[440px] max-w-[calc(100%-2rem)] rounded-2xl border border-line bg-surface-200 p-6 text-foreground shadow-2xl backdrop:bg-black/70"
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-2">
          <h2 id="support-title" className="font-mono text-base font-semibold uppercase tracking-wide text-signal-light">
            {t('support.title')}
          </h2>
          <form method="dialog">
            <Button type="submit" variant="ghost" size="icon" aria-label={t('support.close')}>
              <X aria-hidden="true" className="h-4 w-4" />
            </Button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-surface-300 p-3">
            <h3 className="text-sm font-medium">Discord</h3>
            <p className="my-2 select-all font-mono text-sm">{DISCORD_USERNAME}</p>
            <Button type="button" variant="secondary" size="sm" onClick={() => void copy(DISCORD_USERNAME)}>
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {t('support.copyDiscord')}
            </Button>
          </div>
          <div className="rounded-lg border border-border bg-surface-300 p-3">
            <h3 className="text-sm font-medium">{t('support.tronAddress')}</h3>
            <p className="my-2 select-all break-all font-mono text-sm">{TRON_ADDRESS}</p>
            <Button type="button" variant="secondary" size="sm" onClick={() => void copy(TRON_ADDRESS)}>
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {t('support.copyAddress')}
            </Button>
          </div>
        </div>
        <p role="status" className="mt-3 min-h-4 text-xs text-neutral-300">
          {feedback && t(feedback === 'copied' ? 'support.copied' : 'support.copyError')}
        </p>
      </dialog>
    </>
  );
}
