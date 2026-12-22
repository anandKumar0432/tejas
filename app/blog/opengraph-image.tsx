import { ImageResponse } from 'next/og';

export const alt = 'Tejas Fort Tech Blog | AI, Business Software & Robotics Labs';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function BlogOpenGraphImage() {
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: '#111111' }}>
            <span>tejas</span>
            <span style={{ color: '#c6410e' }}>fort</span>
            <span style={{ marginLeft: 8, color: '#52525b', fontWeight: 500 }}>TECH BLOG</span>
          </div>
          <div style={{ fontSize: 18, color: '#52525b' }}>tejasforttech.in/blog</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 960 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.08, color: '#111111' }}>
            Engineering playbooks for AI, web software, and school robotics.
          </div>
          <div style={{ fontSize: 26, lineHeight: 1.4, color: '#52525b' }}>
            Practical articles from Anand Kumar, Raushan Raj, and the Tejas Fort Tech engineering team.
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 600, color: '#c6410e' }}>
          AI Automation · Business Software · Website SEO · School STEM Labs
        </div>
      </div>
    ),
    { ...size }
  );
}
