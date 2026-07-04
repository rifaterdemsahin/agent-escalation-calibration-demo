import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Step2CLI: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 130, 150], [0, 1, 1, 0]);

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
          justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif'
        }}>
          <h2 style={{ fontSize: 44, color: '#00d4aa', margin: 0 }}>💻 CLI Demo</h2>
          <div style={{ display: 'flex', gap: 30, marginTop: 30, opacity: interpolate(frame, [20, 40], [0, 1]) }}>
            <div style={{ background: '#0a0a1a', border: '2px solid #e94560', borderRadius: 8, padding: 20, width: 380, fontFamily: 'monospace' }}>
              <p style={{ color: '#e94560', fontSize: 16, fontWeight: 'bold' }}>❌ Naive</p>
              <p style={{ color: '#888', fontSize: 14 }}>FCR: 55%</p>
              <p style={{ color: '#888', fontSize: 14 }}>Accuracy: 65%</p>
              <p style={{ color: '#e94560', fontSize: 14 }}>Interventions: 3</p>
              <p style={{ color: '#888', fontSize: 14 }}>Errors: 7</p>
            </div>
            <div style={{ background: '#0a0a1a', border: '2px solid #00d4aa', borderRadius: 8, padding: 20, width: 380, fontFamily: 'monospace' }}>
              <p style={{ color: '#00d4aa', fontSize: 16, fontWeight: 'bold' }}>✅ Resilient</p>
              <p style={{ color: '#888', fontSize: 14 }}>FCR: 80%</p>
              <p style={{ color: '#888', fontSize: 14 }}>Accuracy: 95%</p>
              <p style={{ color: '#00d4aa', fontSize: 14 }}>Interventions: 1</p>
              <p style={{ color: '#888', fontSize: 14 }}>Errors: 1</p>
            </div>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Step2CLI;
