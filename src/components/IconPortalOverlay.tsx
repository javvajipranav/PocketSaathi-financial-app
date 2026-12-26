import { useEffect, useRef, useState } from 'react';
import { Icon4D, type Icon4DVariant } from './Icon4D';
import { playSound, unlockAudioOnGesture } from '../utils/sound';

interface PortalPayload {
  variant: Icon4DVariant;
  label?: string;
  sound?: 'portalOpen' | 'linkChime';
  id: number;
}

const PORTAL_EVENT = 'ps:open-icon-portal';

/**
 * Triggers the 4D PocketSaathi icon bloom portal from anywhere in the app.
 */
export function triggerIconPortal(
  variant: Icon4DVariant = 'crest',
  label?: string,
  sound: 'portalOpen' | 'linkChime' = 'portalOpen'
): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(PORTAL_EVENT, {
      detail: { variant, label, sound },
    })
  );
}

function inferVariantFromHref(href: string): { variant: Icon4DVariant; label: string } {
  const path = href.toLowerCase();
  if (path.includes('/games')) return { variant: 'games', label: 'Arcade Games' };
  if (path.includes('/city')) return { variant: 'city', label: 'Financial City' };
  if (path.includes('/calculators')) return { variant: 'calculators', label: 'Calculators' };
  if (path.includes('/simulator')) return { variant: 'simulator', label: 'Money Life Sim' };
  if (path.includes('/scam-detective')) return { variant: 'shield', label: 'Scam Detective' };
  if (path.includes('/arena')) return { variant: 'trophy', label: 'Challenge Arena' };
  if (path.includes('/report')) return { variant: 'report', label: 'Monthly Report' };
  if (path.includes('/certificates')) return { variant: 'certificate', label: 'Certificates' };
  if (path.includes('/budget-lab')) return { variant: 'wallet', label: 'Budget Lab' };
  if (path.includes('/playground')) return { variant: 'rocket', label: 'Investment Lab' };
  if (path.includes('/mentor') || path.includes('/ask')) return { variant: 'spark', label: 'AI Mentor' };
  if (path.includes('/modules/banking')) return { variant: 'bank', label: 'Banking' };
  if (path.includes('/learn') || path.includes('/feature')) return { variant: 'crest', label: 'PocketSaathi' };
  return { variant: 'crest', label: 'PocketSaathi' };
}

/**
 * Global listener + non-blocking 4D animated icon portal bloom.
 * - Unlocks Web Audio on the very first touch/click anywhere.
 * - Whenever a user touches any internal link or the PocketSaathi brand icon,
 *   the sculpted 4D icon smoothly blooms open with a pleasing chime!
 */
export function IconPortalOverlay() {
  const [portal, setPortal] = useState<PortalPayload | null>(null);
  const timerRef = useRef<number | null>(null);
  const idCounter = useRef(1);
  const lastLinkTrigger = useRef(0);

  useEffect(() => {
    const showPortal = (
      variant: Icon4DVariant,
      label?: string,
      sound: 'portalOpen' | 'linkChime' = 'portalOpen'
    ) => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      playSound(sound);
      setPortal({ variant, label, sound, id: idCounter.current++ });
      timerRef.current = window.setTimeout(() => {
        setPortal(null);
      }, 900);
    };

    const onCustomEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ variant?: Icon4DVariant; label?: string; sound?: 'portalOpen' | 'linkChime' }>).detail;
      showPortal(detail?.variant ?? 'crest', detail?.label, detail?.sound ?? 'portalOpen');
    };

    const onPointerDown = () => {
      unlockAudioOnGesture();
    };

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      // Skip external links, mailto, tel, or skip-to-content anchors
      if (
        !href ||
        href.startsWith('http') && !href.includes(window.location.host) ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href === '#ps-main-content'
      ) {
        return;
      }

      // Gentle cooldown so rapid double-clicks stay smooth
      const now = Date.now();
      if (now - lastLinkTrigger.current < 320) return;
      lastLinkTrigger.current = now;

      const isBrandLink = anchor.dataset.brandPortal === 'true' || href === '#/' || href === '/';
      if (isBrandLink) {
        showPortal('crest', 'PocketSaathi', 'portalOpen');
      } else {
        const inferred = inferVariantFromHref(href);
        showPortal(inferred.variant, inferred.label, 'linkChime');
      }
    };

    window.addEventListener(PORTAL_EVENT, onCustomEvent);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('click', onDocumentClick, { capture: true });

    return () => {
      window.removeEventListener(PORTAL_EVENT, onCustomEvent);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('click', onDocumentClick, { capture: true });
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!portal) return null;

  return (
    <div
      key={portal.id}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center ps-4d-perspective"
    >
      {/* Subtle radial glow backdrop */}
      <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1.5px] transition-opacity duration-300" />

      {/* Expanding energy ripple rings */}
      <span className="ps-portal-ring-expand absolute w-36 h-36 rounded-full border-2 border-emerald-300/80 shadow-[0_0_40px_rgba(16,185,129,0.5)]" />
      <span
        className="ps-portal-ring-expand absolute w-36 h-36 rounded-full border border-amber-300/75"
        style={{ animationDelay: '100ms' }}
      />

      {/* Blooming 4D Sculpted Icon */}
      <div className="ps-portal-bloom flex flex-col items-center gap-3">
        <Icon4D variant={portal.variant} size={108} orbit interactive={false} />
        {portal.label && (
          <span className="font-brand text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
            {portal.label}
          </span>
        )}
      </div>
    </div>
  );
}
