import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

// Share preview: dark page, name and label in muted text, the title large, one gold redline measuring the bottom margin.
// ponytail: uses the renderer's default sans; load a Manrope .ttf here if the font difference matters.
export function ogImage(label: string, title: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', padding: 80, background: '#121110', color: '#faf9f7' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#aaa195' }}>
          <span>Sameer Acharya</span>
          <span>{label}</span>
        </div>
        <div style={{ fontSize: 80, lineHeight: 1.05, letterSpacing: -2, maxWidth: 960 }}>{title}</div>
        {/* Redline measuring the real 80px bottom margin. */}
        <div style={{ position: 'absolute', right: 80, bottom: 0, height: 80, display: 'flex', alignItems: 'center', gap: 12, color: '#c9a24b', fontSize: 22 }}>
          <span>80</span>
          <div style={{ width: 2, height: 80, background: '#c9a24b' }} />
        </div>
      </div>
    ),
    ogSize,
  );
}
