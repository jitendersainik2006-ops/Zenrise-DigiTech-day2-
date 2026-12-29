export function PaperBurnTransition() {
  return (
    <div className="paper-burn-seam" aria-hidden="true">
      <svg className="paper-burn-svg" viewBox="0 0 1440 84" preserveAspectRatio="none">
        <defs>
          <filter id="zenrise-char-edge" x="-5%" y="-25%" width="110%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.022 0.09"
              numOctaves="4"
              seed="14"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <linearGradient id="zenrise-ember-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E1E1E" />
            <stop offset="18%" stopColor="#FF522A" />
            <stop offset="48%" stopColor="#FFB088" />
            <stop offset="78%" stopColor="#FF522A" />
            <stop offset="100%" stopColor="#1E1E1E" />
          </linearGradient>
        </defs>

        {/* Flush dark top cap so turbulence never exposes a gap under the hero */}
        <rect x="0" y="0" width="1440" height="24" fill="#141414" />
        {/* Warm charred soot halo */}
        <path
          d="M0,40 C120,30 240,58 420,38 C600,18 780,54 960,36 C1140,18 1300,48 1440,32 L1440,48 L0,48 Z"
          fill="rgba(255, 82, 42, 0.18)"
          filter="url(#zenrise-char-edge)"
        />
        {/* Burnt dark paper silhouette */}
        <path
          d="M0,0 L1440,0 L1440,32 C1300,48 1140,18 960,36 C780,54 600,18 420,38 C240,58 120,30 0,40 Z"
          fill="#141414"
          filter="url(#zenrise-char-edge)"
        />
        {/* Glowing molten orange-red ember edge */}
        <path
          d="M0,40 C120,30 240,58 420,38 C600,18 780,54 960,36 C1140,18 1300,48 1440,32"
          fill="none"
          stroke="url(#zenrise-ember-line)"
          strokeWidth="4"
          filter="url(#zenrise-char-edge)"
          className="paper-burn-glow-path"
        />
      </svg>

      <div className="paper-burn-sparks">
        <span className="burn-spark" style={{ left: '14%', animationDelay: '0s' }} />
        <span className="burn-spark" style={{ left: '31%', animationDelay: '0.7s' }} />
        <span className="burn-spark" style={{ left: '49%', animationDelay: '0.35s' }} />
        <span className="burn-spark" style={{ left: '67%', animationDelay: '1.1s' }} />
        <span className="burn-spark" style={{ left: '84%', animationDelay: '0.55s' }} />
      </div>
    </div>
  );
}
