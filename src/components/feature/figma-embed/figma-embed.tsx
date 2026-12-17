import { FIGMA_EMBED_URL } from './figma-embed-links';

// Figma's embed snippet, made fluid: `width` and `height` only give the 16:9
// ratio, the classes size it: page width up to `container-embed`, with a gutter to
// scroll the page by. The caption stays on the reading column. `loading="lazy"` holds the viewer
// back until the visitor scrolls near it.
export function FigmaEmbed() {
  return (
    <figure>
      <div className="px-4">
        <iframe
          src={FIGMA_EMBED_URL}
          title="Portfolio design system in Figma"
          width="800"
          height="450"
          loading="lazy"
          allowFullScreen
          className="mx-auto block aspect-video h-auto w-full max-w-container-embed rounded-2xl border in-data-[theme=wireframe]:rounded-(--sketch-frame-radius) in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground"
        />
      </div>

      <figcaption className="mx-auto mt-3 max-w-container-readable px-4 text-sm text-muted-foreground xl:px-0">
        This Figma file shows insights into my own working style, the goal is to
        have a tokenized, componentized and documented design system in place.
      </figcaption>
    </figure>
  );
}
