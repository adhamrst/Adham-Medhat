import { useEffect, useRef } from 'react';

export function useDialogFocus(isOpen: boolean) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = panel.current;
    if (!isOpen || !dialog) return;
    const opener = document.activeElement;
    const getControls = () =>
      [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')]
        .filter((control) => control.tabIndex >= 0 && control.getClientRects().length > 0);

    const initial = dialog.querySelector<HTMLElement>('[data-dialog-focus]') ?? getControls()[0];
    initial?.focus({ preventScroll: true });

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const controls = getControls();
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first) return;

      const active = document.activeElement;
      if (!dialog.contains(active) || active === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', keepFocusInside);
    return () => {
      document.removeEventListener('keydown', keepFocusInside);
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return panel;
}
