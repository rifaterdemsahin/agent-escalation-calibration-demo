import React from 'react';
import { AbsoluteFill, Img, Audio, useCurrentFrame, interpolate } from 'remotion';

interface Props {
  svgData?: string;
  audioSrc?: string;
  script?: string;
}

const Scene4Metrics: React.FC<Props> = ({ svgData, audioSrc }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 160, 180], [0, 1, 1, 0]);

  const fcrValue = Math.min(55 + Math.floor((frame - 20) * 0.8), 80);
  const accValue = Math.min(65 + Math.floor((frame - 20) * 1.0), 95);
  const interValue = Math.max(3 - Math.floor((frame - 20) * 0.07), 0);

  const fcrOpacity = interpolate(frame, [20, 40], [0, 1]);
  const accOpacity = interpolate(frame, [50, 70], [0, 1]);
  const interOpacity = interpolate(frame, [80, 100], [0, 1]);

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
          <h2 style={{ fontSize: 48, color: '#e8c766', margin: 0 }}>📊 Performance Metrics</h2>

          <div style={{ display: 'flex', gap: 40, marginTop: 40 }}>
            <div style={{
              background: '#16213e', border: '2px solid #00d4aa', borderRadius: 12,
              padding: '20px 40px', textAlign: 'center', opacity: fcrOpacity
            }}>
              <p style={{ fontSize: 56, color: '#00d4aa', margin: 0, fontWeight: 'bold' }}>
                {fcrValue}%
              </p>
              <p style={{ fontSize: 20, color: '#c0c0c0' }}>📈 FCR</p>
              <p style={{ fontSize: 14, color: fcrValue >= 80 ? '#00d4aa' : '#e94560' }}>
                {fcrValue >= 80 ? '✅ Target Met' : '❌ Below Target'}
              </p>
            </div>
            <div style={{
              background: '#16213e', border: '2px solid #e8c766', borderRadius: 12,
              padding: '20px 40px', textAlign: 'center', opacity: accOpacity
            }}>
              <p style={{ fontSize: 56, color: '#e8c766', margin: 0, fontWeight: 'bold' }}>
                {accValue}%
              </p>
              <p style={{ fontSize: 20, color: '#c0c0c0' }}>🎯 Escalation Accuracy</p>
              <p style={{ fontSize: 14, color: '#00d4aa' }}>
                {accValue >= 90 ? '✅ Excellent' : 'Improving'}
              </p>
            </div>
            <div style={{
              background: '#16213e',               border: '2px solid #00d4aa', borderRadius: 12,
              padding: '20px 40px', textAlign: 'center', opacity: interOpacity
            }}>
              <p style={{ fontSize: 56, color: '#00d4aa', margin: 0, fontWeight: 'bold' }}>
                {interValue}
              </p>
              <p style={{ fontSize: 20, color: '#c0c0c0' }}>🔄 Coordinator Interventions</p>
              <p style={{ fontSize: 14, color: interValue <= 1 ? '#00d4aa' : '#e94560' }}>
                {interValue <= 1 ? '✅ Low Overhead' : '⚠️ Too High'}
              </p>
            </div>
          </div>

          <div style={{
            marginTop: 40, padding: '15px 40px',
            background: '#003d1a', border: '2px solid #00d4aa', borderRadius: 8,
            opacity: interpolate(frame, [110, 130], [0, 1])
          }}>
            <p style={{ fontSize: 22, color: '#00d4aa', fontWeight: 'bold' }}>
              🎯 80% FCR Target Achieved! ✅
            </p>
          </div>
        </div>
      )}
      {audioSrc && <Audio src={audioSrc} />}
    </AbsoluteFill>
  );
};

export default Scene4Metrics;
