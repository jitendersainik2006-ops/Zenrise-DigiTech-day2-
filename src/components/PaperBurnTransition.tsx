export function PaperBurnTransition() {
  return (
    <div className="paper-burn-seam" aria-hidden="true">
      <svg className="paper-burn-svg" viewBox="0 0 1440 72" preserveAspectRatio="none">
        <defs>
          <filter id="zenrise-char-edge" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025 0.08"
              numOctaves="3"
              seed="14"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <linearGradient id="zenrise-ember-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#141414" />
            <stop offset="25%" stopColor="#FF522A" />
            <stop offset="50%" stopColor="#FF8E72" />
            <stop offset="75%" stopColor="#FF522A" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>
        </defs>

        {/* Burnt dark paper silhouette */}
        <path
          d="M0,0 L1440,0 L1440,28 C1260,44 1080,18 900,34 C720,50 540,16 360,34 C180,52 90,26 0,36 Z"
          fill="#141414"
          filter="url(#zenrise-char-edge)"
        />
        {/* Glowing orange-red ember edge */}
        <path
          d="M0,36 C90,26 180,52 360,34 C540,16 720,50 900,34 C1080,18 1260,44 1440,28"
          fill="none"
          stroke="url(#zenrise-ember-line)"
          strokeWidth="3.5"
          filter="url(#zenrise-char-edge)"
          className="paper-burn-glow-path"
        />
      </svg>
    </div>
  );
}
