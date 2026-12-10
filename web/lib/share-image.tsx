import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Manrope as static TTFs (the image renderer can't read the site's woff2 files). OFL licensed.
// Cached so routes that prerender their image (builds) can read the files at build time.
async function font(weight: 400 | 500) {
  'use cache';
  const b = await readFile(join(process.cwd(), `assets/fonts/Manrope-${weight}.ttf`));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}

export const ogSize = { width: 1200, height: 630 };

// Share preview: dark page, name and label in muted text, the title large, one gold redline measuring the bottom margin.
export async function ogImage(label: string, title: string) {
  const [regular, medium] = await Promise.all([font(400), font(500)]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', padding: 80, background: '#121110', color: '#faf9f7', fontFamily: 'Manrope' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#aaa195' }}>
          <span>Sameer Acharya</span>
          <span>{label}</span>
        </div>
        <div style={{ fontSize: 80, fontWeight: 500, lineHeight: 1.05, letterSpacing: -2.4, maxWidth: 960 }}>{title}</div>
        {/* Redline measuring the real 80px bottom margin. */}
        <div style={{ position: 'absolute', right: 80, bottom: 0, height: 80, display: 'flex', alignItems: 'center', gap: 12, color: '#c9a24b', fontSize: 22 }}>
          <span>80</span>
          <div style={{ width: 2, height: 80, background: '#c9a24b' }} />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Manrope', data: regular, weight: 400, style: 'normal' },
        { name: 'Manrope', data: medium, weight: 500, style: 'normal' },
      ],
    },
  );
}
