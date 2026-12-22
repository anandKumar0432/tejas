import { ImageResponse } from 'next/og';

export const alt =
  'Tejas Fort Tech | Turnkey AI & Robotics Labs and Certified Trainers for Schools';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function RoboticsOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#111111',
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
                backgroundColor: '#c6410e',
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
            <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: '#ffffff' }}>
              <span>tejas</span>
              <span style={{ color: '#e65d28' }}>fort</span>
              <span style={{ marginLeft: 8, color: '#a1a1aa', fontWeight: 500 }}>TECH</span>
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#a1a1aa',
            }}
          >
            tejasforttech.in/robotics-labs
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 980 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            AI & Robotics Labs for Schools, Built and Taught End-to-End.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: '#d4d4d8',
            }}
          >
            Complete hardware labs, Grades 3–12 curriculum, and dedicated certified trainers deployed directly to your school campus.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            borderTop: '1px solid #27272a',
            paddingTop: 28,
            fontSize: 20,
            fontWeight: 600,
            color: '#f4f4f5',
          }}
        >
          <span>Turnkey Hardware Setup</span>
          <span style={{ color: '#e65d28' }}>•</span>
          <span>Dedicated School Trainers</span>
          <span style={{ color: '#e65d28' }}>•</span>
          <span>Grades 3–12 STEM Curriculum</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
