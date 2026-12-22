import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
          borderRadius: 36,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: '#111111',
            fontFamily: 'sans-serif',
            lineHeight: 1,
          }}
        >
          <span>T</span>
          <span style={{ color: '#c6410e' }}>F</span>
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.24em',
            color: '#111111',
            fontFamily: 'sans-serif',
          }}
        >
          TECH
        </div>
      </div>
    ),
    { ...size }
  );
}
