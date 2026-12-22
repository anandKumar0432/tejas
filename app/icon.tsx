import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
          borderRadius: 6,
          border: '1px solid #e5e5e7',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '-0.06em',
            color: '#111111',
            fontFamily: 'sans-serif',
          }}
        >
          <span>T</span>
          <span style={{ color: '#c6410e' }}>F</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
