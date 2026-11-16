import type { SanityImageSource } from '@sanity/image-url';
import { urlFor } from '@/sanity/image';
import { ILLUSTRATIONS } from './mocks';

type Props = {
  illustration: keyof typeof ILLUSTRATIONS | null;
  coverImage: (SanityImageSource & { alt?: string; asset?: unknown }) | null;
  width: number;
};

// Project cover: an uploaded image when there is one, otherwise the coded mock.
export function Cover({ illustration, coverImage, width }: Props) {
  if (coverImage?.asset) {
    // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN already resizes and serves modern formats
    return <img className="cover-img" src={urlFor(coverImage).width(width).url()} alt={coverImage.alt ?? ''} />;
  }
  const Mock = illustration ? ILLUSTRATIONS[illustration] : null;
  return Mock ? <Mock /> : null;
}
