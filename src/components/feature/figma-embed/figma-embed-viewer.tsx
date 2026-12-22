'use client';

import { useRef, useState } from 'react';

import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';

import { FIGMA_EMBED_URL } from './figma-embed-links';

// An iframe takes every wheel and touch event under the pointer, so the page
// stops scrolling while the viewer is in view. Until the visitor asks to explore
// the file, a cover lets those events through to the page. A click or Enter
// hands them to Figma; leaving with the mouse or "Scroll the page" gives them back.
export function FigmaEmbedViewer() {
  const [active, setActive] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const activate = () => {
    setActive(true);
    // Keyboard users land in the viewer, and Tab leaves it again.
    iframeRef.current?.focus();
  };

  return (
    <div
      className="relative mx-auto aspect-video w-full max-w-container-embed"
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setActive(false);
      }}
    >
      <iframe
        ref={iframeRef}
        src={FIGMA_EMBED_URL}
        title="Portfolio design system in Figma"
        width="800"
        height="450"
        loading="lazy"
        allowFullScreen
        onBlur={() => setActive(false)}
        className={cn(
          'block size-full rounded-2xl border',
          !active && 'pointer-events-none'
        )}
      />

      {active ? (
        <Button
          variant="contained-muted"
          size="small"
          className="absolute top-3 right-3"
          onClick={() => setActive(false)}
        >
          Scroll the page
        </Button>
      ) : (
        <button
          type="button"
          onClick={activate}
          className="focus-visible:ring-ring/50 absolute inset-0 cursor-pointer rounded-2xl outline-none focus-visible:ring-3"
        >
          <span className="sr-only">Explore the Figma file</span>
        </button>
      )}
    </div>
  );
}
