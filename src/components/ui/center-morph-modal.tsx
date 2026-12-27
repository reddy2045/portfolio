"use client";

import React, {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { EASE_OUT } from "./center-morph-modal-utils/ease";
import { PresenceGate } from "./center-morph-modal-utils/presence-gate";

type ModalContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
};

const ModalContext = createContext<ModalContextValue | null>(null);

function useModal(component: string) {
  const context = useContext(ModalContext);
  if (!context) throw new Error(`${component} must be used within <CenterMorphModal>`);
  return context;
}

export function CenterMorphModal({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}: {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const id = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const controlled = controlledOpen !== undefined;
  const open = controlled ? controlledOpen : internalOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (!controlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );
  const value = useMemo(
    () => ({
      open,
      setOpen,
      triggerId: `${id}-trigger`,
      contentId: `${id}-content`,
    }),
    [id, open, setOpen],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function CenterMorphModalTrigger({ children }: { children: ReactElement }) {
  const context = useModal("CenterMorphModalTrigger");
  if (!isValidElement(children)) return children;
  const child = children as ReactElement<Record<string, unknown>>;
  const childOnClick = child.props.onClick as ((event: React.MouseEvent<HTMLElement>) => void) | undefined;

  return cloneElement(child, {
    id: context.triggerId,
    "aria-haspopup": "dialog",
    "aria-expanded": context.open,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event);
      if (!event.defaultPrevented) context.setOpen(!context.open);
    },
  });
}

export function CenterMorphModalClose({ children }: { children: ReactElement }) {
  const context = useModal("CenterMorphModalClose");
  if (!isValidElement(children)) return children;
  const child = children as ReactElement<Record<string, unknown>>;
  const childOnClick = child.props.onClick as ((event: React.MouseEvent<HTMLElement>) => void) | undefined;

  return cloneElement(child, {
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event);
      if (!event.defaultPrevented) context.setOpen(false);
    },
  });
}

const FOLD = "inset(48% 48% 48% 48% round 30px)";
const OPEN = "inset(0% 0% 0% 0% round 30px)";

export function CenterMorphModalContent({
  children,
  ariaLabel,
  dismissible = true,
  showCloseButton = true,
  closeButtonLabel = "Close modal",
  className,
  backdropClassName,
}: {
  children: ReactNode;
  ariaLabel: string;
  dismissible?: boolean;
  showCloseButton?: boolean;
  closeButtonLabel?: string;
  className?: string;
  backdropClassName?: string;
}) {
  const context = useModal("CenterMorphModalContent");
  const reduced = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!context.open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && dismissible) context.setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => panelRef.current?.focus());

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [context.open, dismissible, context]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {context.open ? (
        <PresenceGate>
          {({ isPresent, gate }) => (
            <>
              <motion.button
                type="button"
                aria-label="Dismiss modal"
                tabIndex={-1}
                disabled={!dismissible}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.1 : 0.28, ease: EASE_OUT }}
                onClick={() => dismissible && context.setOpen(false)}
                className={cn(
                  "pointer-events-auto fixed inset-0 z-[100] h-full w-full cursor-default bg-slate-950/15 backdrop-blur-sm",
                  backdropClassName,
                )}
              />
              <div className="pointer-events-none fixed inset-4 z-[100] flex items-center justify-center overflow-y-auto">
                <div className="flex w-full flex-col items-center py-8">
                  <motion.div
                    ref={panelRef}
                    id={context.contentId}
                    role="dialog"
                    aria-modal="true"
                    aria-label={ariaLabel}
                    tabIndex={-1}
                    initial={reduced ? { opacity: 0, clipPath: OPEN } : { opacity: 1, clipPath: FOLD }}
                    animate={{ opacity: 1, clipPath: OPEN }}
                    exit={reduced ? { opacity: 0, clipPath: OPEN } : { opacity: 1, clipPath: FOLD }}
                    transition={{ duration: reduced ? 0.14 : 0.43, ease: EASE_OUT }}
                    inert={!isPresent}
                    className={cn(
                      "pointer-events-auto relative w-full max-w-md origin-center overflow-hidden rounded-[30px] border border-[#deded8] bg-white shadow-2xl will-change-[clip-path]",
                      className,
                    )}
                  >
                    {children}
                    {showCloseButton && (
                      <motion.button
                        type="button"
                        aria-label={closeButtonLabel}
                        onClick={() => context.setOpen(false)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: reduced ? 0 : 0.16, duration: 0.2, ease: EASE_OUT }}
                        className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#deded8] bg-white/90 text-[#686860] shadow-sm transition-colors hover:bg-[#eeeeea]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                    )}
                  </motion.div>
                </div>
              </div>
            </>
          )}
        </PresenceGate>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default CenterMorphModal;
