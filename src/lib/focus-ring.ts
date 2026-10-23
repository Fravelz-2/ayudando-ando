/** Anillo de foco para botones, logo y controles — rojo acento en ambos temas. */
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-aa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-aa-focus-offset focus-visible:shadow-[0_0_0_4px_var(--aa-focus-glow)]";

/** Enlaces en línea (párrafos): texto acento + anillo suave al foco. */
export const focusLink =
  "cursor-pointer rounded-sm outline-none focus-visible:text-aa-accent focus-visible:ring-2 focus-visible:ring-aa-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-aa-focus-offset focus-visible:shadow-[0_0_0_3px_var(--aa-focus-glow)]";

/** Nav con subrayado animado: mismo aspecto en hover y foco, sin anillo extra. */
export const focusNav =
  "outline-none focus-visible:ring-0 focus-visible:ring-offset-0";

/** Campos de formulario. */
export const focusInput =
  "outline-none focus-visible:border-aa-accent focus-visible:ring-2 focus-visible:ring-aa-accent/40 focus-visible:ring-offset-1 focus-visible:ring-offset-aa-focus-offset";
