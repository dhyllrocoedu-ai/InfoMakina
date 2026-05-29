/** Pexels CDN — reliable hotlinking in Expo Go (verified HTTP 200). */
export const pexels = (photoId: number) =>
  `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop`;

/** Legacy Unsplash helper (only use IDs verified to load). */
export const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const galleryPexels = (...ids: number[]) => ids.map(pexels);

/** @deprecated Use pexels() for new entries — kept for raw data files. */
export const img = unsplash;
export const gallery = (...ids: string[]) => ids.map(unsplash);
