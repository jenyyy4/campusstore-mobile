// Builds a resized, cropped photo URL from an Unsplash photo id.
// Photos are free to use under the Unsplash License (https://unsplash.com/license).
export const unsplashPhoto = (photoId: string, width = 600): string =>
  `https://images.unsplash.com/photo-${photoId}?w=${width}&q=80&auto=format&fit=crop`;
