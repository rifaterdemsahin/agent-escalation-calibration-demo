import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Scene2Naive: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 220, 240], [0, 1, 1, 0]);
  const warningOpacity = interpolate(frame, [60, 80, 180, 200], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', opacity }}>
      {svgData && (
        <Img
          src={`data:image/svg+xml;utf8,${encodeURIComponent(svgData)}`}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      )}
      {!svgData && (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif',
          padding: 40
        }}>
          <h2 style={{ fontSize: 56, color: '#e94560', margin: 0 }}>❌ Naive Approach</h2>
          <p style={{ fontSize: 28, color: '#c0c0c0', marginTop: 20 }}>
            No Escalation Criteria in System Prompt
          </p>

          <div style={{
            display: 'flex', gap: 40, marginTop: 50,
            opacity: interpolate(frame, [30, 50], [0, 1])
          }}>
            <div style={{
              background: '#3d0000', border: '2px solid #e94560', borderRadius: 12,
              padding: 30, width: 350
            }}>
              <p style={{ fontSize: 24, color: '#e94560', fontWeight: 'bold' }}>📦 Simple Ticket</p>
              <p style={{ fontSize: 18, color: '#c0c0c0' }}>Damage replacement with photo evidence</p>
              <p style={{ fontSize: 22, color: '#e94560', marginTop: 20 }}>🤷 Agent: "Not sure..."</p>
              <p style={{ fontSize: 20, color: '#e94560' }}>🔄 Escalates → Wrong!</p>
            </div>
            <div style={{
              background: '#3d0000', border: '2px solid #e94560', borderRadius: 12,
              padding: 30, width: 350
            }}>
              <p style={{ fontSize: 24, color: '#e94560', fontWeight: 'bold' }}>⚖️ Policy Exception</p>
              <p style={{ fontSize: 18, color: '#c0c0c0' }}>60-day return request</p>
              <p style={{ fontSize: 22, color: '#e94560', marginTop: 20 }}>🤷 Agent: "I got this!"</p>
              <p style={{ fontSize: 20, color: '#e94560' }}>⚡ Fails → Not authorized!</p>
            </div>
          </div>

          <div style={{
            marginTop: 40, padding: '20px 40px',
            background: warningOpacity > 0.5 ? '#e94560' : 'transparent',
            borderRadius: 8, transition: 'all 0.3s'
          }}>
            <p style={{ fontSize: 24, color: '#fff', fontWeight: 'bold' }}>
              ⚠️ Coordinator Forced Escalation
            </p>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Scene2Naive;
