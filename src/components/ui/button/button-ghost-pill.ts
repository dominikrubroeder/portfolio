// The ghost hover: a tinted pill that grows behind the element on hover and
// press. `Button` ghost variants use it; so can a part of a larger control that
// reacts on its own.
export const ghostPill =
  "relative rounded-2xl z-10 after:absolute after:inset-0 after:-z-10 after:rounded-2xl after:will-change-transform after:motion-safe:scale-80 after:bg-primary/10 after:opacity-0 after:motion-safe:transition-[scale,opacity] after:motion-safe:duration-300 after:motion-safe:ease-interactive after:content-[''] in-data-[theme=wireframe]:after:rounded-(--sketch-button-outline-radius) in-data-[theme=wireframe]:after:border-2 in-data-[theme=wireframe]:after:border-foreground active:text-foreground active:after:scale-100 hover:after:scale-100 active:after:opacity-100 hover:after:opacity-100 active:text-foreground";
