import { FIGMA_EMBED_URL } from './figma-embed-links';

// Figma's embed snippet, made fluid: `width` and `height` only give the 16:9
// ratio, the classes size it to the column. `loading="lazy"` holds the viewer
// back until the visitor scrolls near it.
export function FigmaEmbed() {
  return (
    <figure>
      <iframe
        src={FIGMA_EMBED_URL}
        title="Portfolio design system in Figma"
        width="800"
        height="450"
        loading="lazy"
        allowFullScreen
        className="block aspect-video h-auto w-full rounded-2xl border in-data-[theme=wireframe]:rounded-(--sketch-frame-radius) in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground"
      />

      <figcaption className="mt-3 text-sm text-muted-foreground">
        This Figma file shows insights into my own working style, making sure to
        use Figma’s native features such as tokens, variables, modes and styles.
      </figcaption>
    </figure>
  );
}
