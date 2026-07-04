import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Step1Domain: React.FC<Props> = ({ svgData, audioSrc }) => {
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
          justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif',
          padding: 40
        }}>
          <h2 style={{ fontSize: 44, color: '#00d4aa', margin: 0 }}>🏗️ Domain Model</h2>
          <div style={{ display: 'flex', gap: 20, marginTop: 30, opacity: interpolate(frame, [20, 40], [0, 1]) }}>
            <div style={{ background: '#0f3460', border: '2px solid #00d4aa', borderRadius: 8, padding: 20, width: 240 }}>
              <p style={{ fontSize: 20, color: '#00d4aa', fontWeight: 'bold' }}>📋 Ticket</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>type, complexity</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>photoEvidence ✓</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>policyException?</p>
            </div>
            <div style={{ background: '#0f3460', border: '2px solid #e8c766', borderRadius: 8, padding: 20, width: 240 }}>
              <p style={{ fontSize: 20, color: '#e8c766', fontWeight: 'bold' }}>📊 Result</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>status, escalationReason</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>errorContext</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>attemptLog</p>
            </div>
            <div style={{ background: '#0f3460', border: '2px solid '#00d4aa', borderRadius: 8, padding: 20, width: 240 }}>
              <p style={{ fontSize: 20, color: '#00d4aa', fontWeight: 'bold' }}>📈 Metrics</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>FCR, Accuracy</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>Interventions</p>
              <p style={{ fontSize: 14, color: '#c0c0c0' }}>Token Usage</p>
            </div>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Step1Domain;
