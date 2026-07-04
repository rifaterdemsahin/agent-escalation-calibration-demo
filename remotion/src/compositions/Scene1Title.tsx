import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Scene1Title: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 20, 100, 120], [0, 1, 1, 0]);
  const scale = spring({ frame: frame, fps, config: { damping: 10 } });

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
          <h1 style={{
            fontSize: 72, color: '#00d4aa', margin: 0,
            transform: `scale(${scale})`, textAlign: 'center'
          }}>
            🔧 Customer Support<br />Resolution Agent
          </h1>
          <p style={{ fontSize: 32, color: '#e0e0e0', marginTop: 30 }}>
            FCR Challenge: 55% → 80% 🎯
          </p>
          <p style={{ fontSize: 20, color: '#888', marginTop: 50 }}>
            🤖 Auto-Detect (DeepSeek V4 Flash)
          </p>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Scene1Title;
