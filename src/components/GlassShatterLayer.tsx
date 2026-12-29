interface GlassShatterLayerProps {
  shatterKey: number;
}

const SHARDS = [
  { clip: 'polygon(0% 0%, 34% 0%, 22% 44%, 0% 32%)', tx: '-42px', ty: '-36px', rot: '-14deg', delay: '0ms' },
  { clip: 'polygon(34% 0%, 68% 0%, 54% 38%, 22% 44%)', tx: '12px', ty: '-48px', rot: '10deg', delay: '25ms' },
  { clip: 'polygon(68% 0%, 100% 0%, 100% 36%, 54% 38%)', tx: '48px', ty: '-32px', rot: '16deg', delay: '15ms' },
  { clip: 'polygon(0% 32%, 22% 44%, 28% 72%, 0% 68%)', tx: '-52px', ty: '8px', rot: '-12deg', delay: '35ms' },
  { clip: 'polygon(22% 44%, 54% 38%, 48% 70%, 28% 72%)', tx: '-10px', ty: '24px', rot: '8deg', delay: '10ms' },
  { clip: 'polygon(54% 38%, 100% 36%, 76% 68%, 48% 70%)', tx: '38px', ty: '14px', rot: '-9deg', delay: '30ms' },
  { clip: 'polygon(100% 36%, 100% 74%, 76% 68%)', tx: '54px', ty: '28px', rot: '18deg', delay: '45ms' },
  { clip: 'polygon(0% 68%, 28% 72%, 32% 100%, 0% 100%)', tx: '-38px', ty: '44px', rot: '-15deg', delay: '20ms' },
  { clip: 'polygon(28% 72%, 48% 70%, 66% 100%, 32% 100%)', tx: '6px', ty: '52px', rot: '11deg', delay: '40ms' },
  { clip: 'polygon(48% 70%, 76% 68%, 100% 100%, 66% 100%)', tx: '34px', ty: '48px', rot: '-13deg', delay: '15ms' },
  { clip: 'polygon(76% 68%, 100% 74%, 100% 100%)', tx: '50px', ty: '42px', rot: '19deg', delay: '30ms' },
];

export function GlassShatterLayer({ shatterKey }: GlassShatterLayerProps) {
  if (shatterKey === 0) return null;

  return (
    <div key={shatterKey} className="glass-shatter-overlay" aria-hidden="true">
      {SHARDS.map((shard, index) => (
        <span
          key={index}
          className="glass-shard"
          style={
            {
              clipPath: shard.clip,
              '--tx': shard.tx,
              '--ty': shard.ty,
              '--rot': shard.rot,
              animationDelay: shard.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
