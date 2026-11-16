import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Sameer Acharya, product designer in Kathmandu';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogImage('Product designer in Kathmandu', 'Clear interfaces for complex products, designed through to code');
}
