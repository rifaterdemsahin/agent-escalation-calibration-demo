import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Step4Outro: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 100, 120], [0, 1, 1, 0]);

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
          <h2 style={{ fontSize: 52, color: '#00d4aa', margin: 0 }}>🎯 Summary</h2>
          <p style={{ fontSize: 28, color: '#c0c0c0', marginTop: 20, textAlign: 'center', maxWidth: 800 }}>
            Add explicit escalation criteria to your system prompt<br />
            with few-shot examples for proper calibration
          </p>
          <div style={{ marginTop: 50, padding: '20px 40px', background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 8 }}>
            <p style={{ fontSize: 24, color: '#00d4aa', fontWeight: 'bold' }}>55% → 80% FCR ✅</p>
            <p style={{ fontSize: 18, color: '#c0c0c0', marginTop: 10 }}>
              🤖 Auto-Detect (Executing AI Assistant Model — DeepSeek V4 Flash)
            </p>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Step4Outro;
