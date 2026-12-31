import { X } from 'lucide-react';
import { getPathFromRoute, type RouteId } from '../../data/navigation';
import { Button } from '../ui/Button';

export interface CookieNoticeProps {
  visible: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onNavigate: (route: RouteId) => void;
}

export function CookieNotice({
  visible,
  onAcceptAll,
  onEssentialOnly,
  onNavigate,
}: CookieNoticeProps) {
  if (!visible) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 z-50 mx-auto max-w-4xl rounded-xl border border-forest-800 bg-forest-950 p-4 text-canvas shadow-lg sm:bottom-5 sm:p-5"
    >
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-1 pr-10 sm:pr-0">
          <p className="text-xs font-semibold text-earth-100">Cookie notice</p>
          <p className="text-xs leading-relaxed text-canvas/90 sm:text-sm">
            This website uses essential browser storage to remember your notice
            preference.{' '}
            <a
              href={getPathFromRoute('privacy')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="inline-flex min-h-[44px] items-center font-semibold text-earth-100 underline underline-offset-4 hover:text-white focus-visible:outline-earth-100 sm:inline sm:min-h-0"
            >
              Privacy Policy
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="on-dark-secondary"
            size="sm"
            className="flex-1 sm:flex-none"
            onClick={onEssentialOnly}
          >
            Essential only
          </Button>
          <Button
            variant="on-dark"
            size="sm"
            className="flex-1 sm:flex-none"
            onClick={onAcceptAll}
          >
            Accept
          </Button>
        </div>

        <button
          type="button"
          onClick={onEssentialOnly}
          aria-label="Dismiss cookie notice"
          className="absolute right-1.5 top-1.5 inline-flex h-11 w-11 items-center justify-center rounded-lg text-canvas/85 hover:bg-white/10 hover:text-white focus-visible:outline-earth-100 sm:hidden cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
