export const formatHomepage = (url: string) => {
  if (url.length === 0) return undefined;

  if (url.startsWith("http://") || url.startsWith("https://")) return url;

  return `https://${url}`;
};
