// Tints for the illustrated placeholder covers (see GameCoverArt.astro).
// A game whose `art` field names one of these gets that drawn scene until it has real key art.
export const coverTints: Record<string, [string, string]> = {
  'void-drift': ['#8b7bff', '#3fd6ff'],
  emberfall: ['#ff6a3d', '#ffb347'],
  lumen: ['#5ef0c8', '#9fd8ff'],
  gridlock: ['#4aa3ff', '#56e0b4'],
  'nova-post': ['#ffb44a', '#7fa8ff'],
};

export const hasCoverArt = (game: { art?: string }) => !!game.art && game.art in coverTints;
