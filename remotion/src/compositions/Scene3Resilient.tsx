import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Scene3Resilient: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 20, 280, 300], [0, 1, 1, 0]);

  const pillar1Scale = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const pillar2Scale = spring({ frame: frame - 60, fps, config: { damping: 12 } });
  const pillar3Scale = spring({ frame: frame - 90, fps, config: { damping: 12 } });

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
          <h2 style={{ fontSize: 52, color: '#00d4aa', margin: 0 }}>✅ Resilient Architecture</h2>
          <p style={{ fontSize: 26, color: '#c0c0c0', marginTop: 15 }}>
            Explicit Escalation Criteria + Few-Shot Examples
          </p>

          <div style={{ display: 'flex', gap: 30, marginTop: 40 }}>
            <div style={{
              background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12,
              padding: 25, width: 280, transform: `scale(${pillar1Scale || 0})`,
              opacity: interpolate(frame - 30, [0, 30], [0, 1])
            }}>
              <p style={{ fontSize: 36, margin: 0, textAlign: 'center' }}>📋</p>
              <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold', textAlign: 'center' }}>
                Clear Criteria
              </p>
              <p style={{ fontSize: 16, color: '#c0c0c0', textAlign: 'center' }}>
                What to resolve vs escalate
              </p>
            </div>
            <div style={{
              background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12,
              padding: 25, width: 280, transform: `scale(${pillar2Scale || 0})`,
              opacity: interpolate(frame - 60, [0, 30], [0, 1])
            }}>
              <p style={{ fontSize: 36, margin: 0, textAlign: 'center' }}>📚</p>
              <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold', textAlign: 'center' }}>
                Few-Shot Examples
              </p>
              <p style={{ fontSize: 16, color: '#c0c0c0', textAlign: 'center' }}>
                4 concrete scenarios
              </p>
            </div>
            <div style={{
              background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 12,
              padding: 25, width: 280, transform: `scale(${pillar3Scale || 0})`,
              opacity: interpolate(frame - 90, [0, 30], [0, 1])
            }}>
              <p style={{ fontSize: 36, margin: 0, textAlign: 'center' }}>🛡️</p>
              <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold', textAlign: 'center' }}>
                Structured Escalation
              </p>
              <p style={{ fontSize: 16, color: '#c0c0c0', textAlign: 'center' }}>
                Clean handoff to humans
              </p>
            </div>
          </div>

          <div style={{
            marginTop: 40, padding: '15px 30px',
            background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 8,
            opacity: interpolate(frame - 120, [0, 30], [0, 1])
          }}>
            <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold' }}>
              🎯 Destructive command shattered by shield!
            </p>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Scene3Resilient;
