interface GlassShatterLayerProps {
  shatterKey: number;
}

const SHARDS = [
  { clip: 'polygon(0% 0%, 28% 0%, 18% 36%, 0% 26%)', tx: '-48px', ty: '-40px', rx: '14deg', ry: '-18deg', rot: '-16deg', delay: '0ms' },
  { clip: 'polygon(28% 0%, 56% 0%, 48% 34%, 18% 36%)', tx: '-8px', ty: '-54px', rx: '18deg', ry: '10deg', rot: '11deg', delay: '20ms' },
  { clip: 'polygon(56% 0%, 82% 0%, 70% 38%, 48% 34%)', tx: '24px', ty: '-48px', rx: '-12deg', ry: '16deg', rot: '-10deg', delay: '10ms' },
  { clip: 'polygon(82% 0%, 100% 0%, 100% 34%, 70% 38%)', tx: '56px', ty: '-36px', rx: '16deg', ry: '22deg', rot: '18deg', delay: '30ms' },
  { clip: 'polygon(0% 26%, 18% 36%, 24% 68%, 0% 62%)', tx: '-58px', ty: '6px', rx: '-10deg', ry: '-20deg', rot: '-14deg', delay: '25ms' },
  { clip: 'polygon(18% 36%, 48% 34%, 44% 66%, 24% 68%)', tx: '-16px', ty: '18px', rx: '12deg', ry: '-12deg', rot: '9deg', delay: '5ms' },
  { clip: 'polygon(48% 34%, 70% 38%, 68% 68%, 44% 66%)', tx: '18px', ty: '22px', rx: '-16deg', ry: '14deg', rot: '-12deg', delay: '15ms' },
  { clip: 'polygon(70% 38%, 100% 34%, 100% 70%, 68% 68%)', tx: '58px', ty: '12px', rx: '14deg', ry: '18deg', rot: '16deg', delay: '35ms' },
  { clip: 'polygon(0% 62%, 24% 68%, 30% 100%, 0% 100%)', tx: '-44px', ty: '48px', rx: '-18deg', ry: '-14deg', rot: '-17deg', delay: '20ms' },
  { clip: 'polygon(24% 68%, 44% 66%, 54% 100%, 30% 100%)', tx: '-6px', ty: '56px', rx: '-14deg', ry: '10deg', rot: '12deg', delay: '40ms' },
  { clip: 'polygon(44% 66%, 68% 68%, 78% 100%, 54% 100%)', tx: '28px', ty: '52px', rx: '12deg', ry: '16deg', rot: '-14deg', delay: '12ms' },
  { clip: 'polygon(68% 68%, 100% 70%, 100% 100%, 78% 100%)', tx: '54px', ty: '46px', rx: '-16deg', ry: '20deg', rot: '19deg', delay: '28ms' },
];

export function GlassShatterLayer({ shatterKey }: GlassShatterLayerProps) {
  if (shatterKey === 0) return null;

  return (
    <div key={shatterKey} className="glass-shatter-overlay" aria-hidden="true">
      <span className="glass-impact-ring" />
      {SHARDS.map((shard, index) => (
        <span
          key={index}
          className="glass-shard"
          style={
            {
              clipPath: shard.clip,
              '--tx': shard.tx,
              '--ty': shard.ty,
              '--rx': shard.rx,
              '--ry': shard.ry,
              '--rot': shard.rot,
              animationDelay: shard.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
