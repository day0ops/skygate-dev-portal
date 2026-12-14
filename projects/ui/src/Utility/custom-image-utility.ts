/**
 * Reads an API's image from its metadata.
 * @param metadata the product or version metadata
 * @returns the `imageURL` entry, if there is one
 */
export const useGetImageURL = (
  metadata: Record<string, string> | undefined | null
) => {
  return metadata?.imageURL;
};
