import React from 'react';
import { AbsoluteFill, Sequence, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const FPS = 30;

const Scene1Title: React.FC<{ svgData?: string }> = ({ svgData }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 100, 120], [0, 1, 1, 0]);
  const scale = interpolate(frame, [0, 20], [0.8, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', opacity, transform: `scale(${scale})` }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif' }}>
        {svgData ? (
          <Img src={`data:image/svg+xml;utf8,${encodeURIComponent(svgData)}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : (
          <>
            <h1 style={{ fontSize: 72, color: '#00d4aa', margin: 0, textAlign: 'center' }}>🔧 Customer Support<br />Resolution Agent</h1>
            <p style={{ fontSize: 32, color: '#e0e0e0', marginTop: 30 }}>FCR Challenge: 55% → 80% 🎯</p>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Naive: React.FC<{ svgData?: string }> = ({ svgData }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 220, 240], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', opacity }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif', padding: 40 }}>
        <h2 style={{ fontSize: 56, color: '#e94560', margin: 0 }}>❌ Naive Approach</h2>
        <p style={{ fontSize: 24, color: '#c0c0c0', marginTop: 20 }}>No escalation criteria → wrong calibration</p>
        <div style={{ display: 'flex', gap: 30, marginTop: 30 }}>
          <div style={{ background: '#3d0000', border: '2px solid #e94560', borderRadius: 12, padding: 20, width: 300 }}>
            <p style={{ fontSize: 20, color: '#e94560', fontWeight: 'bold' }}>📦 Simple → Escalates ❌</p>
          </div>
          <div style={{ background: '#3d0000', border: '2px solid #e94560', borderRadius: 12, padding: 20, width: 300 }}>
            <p style={{ fontSize: 20, color: '#e94560', fontWeight: 'bold' }}>⚖️ Complex → Attempts ❌</p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Resilient: React.FC<{ svgData?: string }> = ({ svgData }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20, 280, 300], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', opacity }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif' }}>
        <h2 style={{ fontSize: 52, color: '#00d4aa', margin: 0 }}>✅ Resilient Solution</h2>
        <p style={{ fontSize: 24, color: '#c0c0c0', marginTop: 15 }}>Explicit criteria + few-shot examples</p>
        <div style={{ display: 'flex', gap: 20, marginTop: 30 }}>
          <div style={{ background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12, padding: 20, width: 250 }}>
            <p style={{ fontSize: 18, color: '#00d4aa', fontWeight: 'bold' }}>📋 Clear Criteria</p>
          </div>
          <div style={{ background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12, padding: 20, width: 250 }}>
            <p style={{ fontSize: 18, color: '#00d4aa', fontWeight: 'bold' }}>📚 Few-Shot Examples</p>
          </div>
          <div style={{ background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12, padding: 20, width: 250 }}>
            <p style={{ fontSize: 18, color: '#00d4aa', fontWeight: 'bold' }}>🛡️ Structured Escalation</p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4Metrics: React.FC<{ svgData?: string }> = ({ svgData }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 160, 180], [0, 1, 1, 0]);
  const fcrValue = Math.min(55 + Math.floor((frame - 20) * 0.8), 80);
  const accValue = Math.min(65 + Math.floor((frame - 20) * 1.0), 95);
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e', opacity }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'system-ui, sans-serif' }}>
        <h2 style={{ fontSize: 48, color: '#e8c766', margin: 0 }}>📊 Results</h2>
        <div style={{ display: 'flex', gap: 40, marginTop: 40 }}>
          <div style={{ background: '#16213e', border: '2px solid #00d4aa', borderRadius: 12, padding: '20px 40px', textAlign: 'center' }}>
            <p style={{ fontSize: 56, color: '#00d4aa', margin: 0, fontWeight: 'bold' }}>{fcrValue}%</p>
            <p style={{ fontSize: 20, color: '#c0c0c0' }}>📈 FCR</p>
          </div>
          <div style={{ background: '#16213e', border: '2px solid #e8c766', borderRadius: 12, padding: '20px 40px', textAlign: 'center' }}>
            <p style={{ fontSize: 56, color: '#e8c766', margin: 0, fontWeight: 'bold' }}>{accValue}%</p>
            <p style={{ fontSize: 20, color: '#c0c0c0' }}>🎯 Accuracy</p>
          </div>
        </div>
        <div style={{ marginTop: 30, background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 8, padding: '15px 40px' }}>
          <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold' }}>🎯 80% FCR — Target Achieved ✅</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FullVideo: React.FC<Props> = ({ svgData, audioSrc }) => {
  return (
    <AbsoluteFill>
      {audioSrc && <Audio src={audioSrc} />}
      <Sequence from={0} durationInFrames={120}>
        <Scene1Title svgData={svgData} />
      </Sequence>
      <Sequence from={120} durationInFrames={240}>
        <Scene2Naive svgData={svgData} />
      </Sequence>
      <Sequence from={360} durationInFrames={300}>
        <Scene3Resilient svgData={svgData} />
      </Sequence>
      <Sequence from={660} durationInFrames={180}>
        <Scene4Metrics svgData={svgData} />
      </Sequence>
      <div style={{
        position: 'absolute', bottom: 20, right: 20, color: '#555',
        fontSize: 14, fontFamily: 'system-ui, sans-serif'
      }}>
        🤖 Auto-Detect (DeepSeek V4 Flash)
      </div>
    </AbsoluteFill>
  );
};

export default FullVideo;
