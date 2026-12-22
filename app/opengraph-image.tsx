import { ImageResponse } from 'next/og';

export const alt =
  'Tejas Fort Tech | Business Software, AI Automation & Website Solutions';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#ffffff',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: '#111111',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              TF
            </div>
            <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: '#111111' }}>
              <span>tejas</span>
              <span style={{ color: '#c6410e' }}>fort</span>
              <span style={{ marginLeft: 8, color: '#52525b', fontWeight: 500 }}>TECH</span>
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#52525b',
            }}
          >
            tejasforttech.in
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#111111',
            }}
          >
            Business software, AI, and websites engineered to last.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: '#52525b',
            }}
          >
            Custom platforms, AI assistants, and operational workflows for clinics, hotels, cafes, photography studios, and growing enterprises.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            borderTop: '1px solid #e5e5e7',
            paddingTop: 28,
            fontSize: 20,
            fontWeight: 600,
            color: '#111111',
          }}
        >
          <span>01. Custom Websites</span>
          <span style={{ color: '#c6410e' }}>•</span>
          <span>02. AI Reception & Automation</span>
          <span style={{ color: '#c6410e' }}>•</span>
          <span>03. Operations Software</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
