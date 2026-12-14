/** Standard page container: centered, width-capped, with tighter gutters on
 *  phones. Class strings are written out in full so Tailwind can see them. */
const MAX_WIDTH = {
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
} as const;

export type PageWidth = keyof typeof MAX_WIDTH;

export function pageContainer(width: PageWidth): string {
  return `mx-auto w-full ${MAX_WIDTH[width]} px-4 py-6 sm:px-8 sm:py-10`;
}
