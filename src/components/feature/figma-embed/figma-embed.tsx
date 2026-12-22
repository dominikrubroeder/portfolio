import { FigmaEmbedViewer } from './figma-embed-viewer';

// Figma's embed snippet, made fluid: the viewer is 16:9 at page width up to
// `container-embed`, with a gutter. The caption stays on the reading column. The
// viewer starts inert, so scrolling the page over it keeps working; see
// `FigmaEmbedViewer`.
export function FigmaEmbed() {
  return (
    <figure>
      <div className="px-4">
        <FigmaEmbedViewer />
      </div>

      <figcaption className="mx-auto mt-3 max-w-container-readable px-4 text-sm text-muted-foreground xl:px-0">
        This Figma file shows insights into my own working style, the goal is to
        have a tokenized, componentized and documented design system in place.
      </figcaption>
    </figure>
  );
}
