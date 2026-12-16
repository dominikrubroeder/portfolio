'use client';

import { useEffect, useState } from 'react';

import { AnimatePresence, motion } from 'motion/react';

import { Typewriter } from '@/components/ui/typewriter';
import type { TypewriterProps } from '@/components/ui/typewriter';

export interface TypewriterOverlayProps extends TypewriterProps {
  /** Called once the overlay has fully finished its exit animation. */
  onExitComplete?: () => void;
  /** Any key press (except a lone modifier) or pointer press closes the overlay early. */
  dismissible?: boolean;
}

const MODIFIER_KEYS = ['Shift', 'Control', 'Alt', 'Meta'];

// Tweens without overshoot. The `motion` default for scale and rotate is an under-damped spring,
// which made the frame and its corner marks wobble.
const ENTER_TRANSITION = { duration: 0.4, ease: [0.22, 1, 0.36, 1] } as const;
const EXIT_TRANSITION = { duration: 0.45, ease: [0.22, 1, 0.36, 1] } as const;

export function TypewriterOverlay({
  onExitComplete,
  dismissible = false,
  ...props
}: TypewriterOverlayProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [hasExited, setHasExited] = useState(false);

  useEffect(() => {
    // Locked until the exit ends: a returning scrollbar would shift the centred frame.
    if (hasExited) return;
    document.body.classList.add('overflow-hidden');
    return () => document.body.classList.remove('overflow-hidden');
  }, [hasExited]);

  useEffect(() => {
    if (!dismissible || !isVisible) return;

    const dismiss = (event: KeyboardEvent | PointerEvent) => {
      if (event instanceof KeyboardEvent && MODIFIER_KEYS.includes(event.key))
        return;
      setIsVisible(false);
    };

    window.addEventListener('keydown', dismiss);
    window.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('pointerdown', dismiss);
    };
  }, [dismissible, isVisible]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        setHasExited(true);
        onExitComplete?.();
      }}
    >
      {isVisible && (
        <motion.div
          key="typewriter-overlay"
          aria-hidden="true"
          className="fixed inset-0 top-0 right-0 bottom-0 left-0 z-100 flex size-full items-center justify-center bg-background"
        >
          <motion.div
            animate={{ scale: [0.2, 1], opacity: [0.8, 1] }}
            transition={ENTER_TRANSITION}
            exit={{ scale: 0.8, opacity: 0, transition: EXIT_TRANSITION }}
            className="sketch-frame relative border p-4 in-data-[theme=wireframe]:border-2 in-data-[theme=wireframe]:border-foreground"
          >
            <motion.span
              animate={{ scale: [0.8, 1], opacity: [0.8, 1] }}
              transition={ENTER_TRANSITION}
              exit={{
                scale: 0.6,
                opacity: 0,
                rotate: 32,
                transition: EXIT_TRANSITION
              }}
              className="absolute -top-1 -left-1 size-2 rounded-full border border-primary bg-primary in-data-[theme=wireframe]:top-[calc(var(--sketch-scale)*0.073rem_-_5px)] in-data-[theme=wireframe]:left-[calc(var(--sketch-scale)*0.44rem_-_5px)] in-data-[theme=wireframe]:rounded-(--sketch-blob-radius)"
            />
            <motion.span
              animate={{ scale: [0.8, 1], opacity: [0.8, 1] }}
              transition={ENTER_TRANSITION}
              exit={{
                scale: 0.6,
                opacity: 0,
                rotate: 32,
                transition: EXIT_TRANSITION
              }}
              className="absolute -top-1 -right-1 size-2 rounded-full border border-primary bg-primary in-data-[theme=wireframe]:top-[calc(var(--sketch-scale)*0.366rem_-_5px)] in-data-[theme=wireframe]:right-[calc(var(--sketch-scale)*0.073rem_-_5px)] in-data-[theme=wireframe]:rounded-(--sketch-blob-radius)"
            />
            <motion.span
              animate={{ scale: [0.8, 1], opacity: [0.8, 1] }}
              transition={ENTER_TRANSITION}
              exit={{
                scale: 0.6,
                opacity: 0,
                rotate: 32,
                transition: EXIT_TRANSITION
              }}
              className="absolute -bottom-1 -left-1 size-2 rounded-full border border-primary bg-primary in-data-[theme=wireframe]:bottom-[calc(var(--sketch-scale)*0.44rem_-_5px)] in-data-[theme=wireframe]:left-[calc(var(--sketch-scale)*0.073rem_-_5px)] in-data-[theme=wireframe]:rounded-(--sketch-blob-radius)"
            />
            <motion.span
              animate={{ scale: [0.8, 1], opacity: [0.8, 1] }}
              transition={ENTER_TRANSITION}
              exit={{
                scale: 0.6,
                opacity: 0,
                rotate: 32,
                transition: EXIT_TRANSITION
              }}
              className="absolute -right-1 -bottom-1 size-2 rounded-full border border-primary bg-primary in-data-[theme=wireframe]:right-[calc(var(--sketch-scale)*0.366rem_-_5px)] in-data-[theme=wireframe]:bottom-[calc(var(--sketch-scale)*0.073rem_-_5px)] in-data-[theme=wireframe]:rounded-(--sketch-blob-radius)"
            />

            <Typewriter
              {...props}
              onComplete={() => {
                props.onComplete?.();
                setIsVisible(false);
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
