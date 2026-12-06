import { useId, useState, type PointerEvent } from 'react';

interface LiquidChromeMonogramProps {
  className?: string;
}

export function LiquidChromeMonogram({ className = 'h-9 w-12' }: LiquidChromeMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `chrome-mono-grad-${uid}`;
  const filterId = `chrome-mono-spec-${uid}`;

  return (
    <svg
      viewBox="0 0 88 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="18%" stopColor="#FFFFFF" />
          <stop offset="36%" stopColor="#818CF8" />
          <stop offset="52%" stopColor="#F8FAFC" />
          <stop offset="68%" stopColor="#475569" />
          <stop offset="84%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#E2E8F0" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            values="-0.25 0; 0.25 0; -0.25 0"
            dur="8s"
            repeatCount="indefinite"
          />
        </linearGradient>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
          <feSpecularLighting
            in="blur"
            surfaceScale="3.2"
            specularConstant="1.15"
            specularExponent="26"
            lightingColor="#ffffff"
            result="specOut"
          >
            <fePointLight x="24" y="-20" z="68" />
          </feSpecularLighting>
          <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMask" />
          <feComposite
            in="SourceGraphic"
            in2="specMask"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.65"
            k4="0"
          />
        </filter>
      </defs>

      <rect
        x="1"
        y="1"
        width="86"
        height="52"
        rx="12"
        fill="rgba(12, 16, 33, 0.72)"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        strokeOpacity="0.65"
      />
      <text
        x="44"
        y="36"
        textAnchor="middle"
        fill={`url(#${gradId})`}
        filter={`url(#${filterId})`}
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="26"
        letterSpacing="-0.04em"
      >
        R&amp;C
      </text>
    </svg>
  );
}

export function LiquidChromeFooterWordmark() {
  const uid = useId().replace(/:/g, '');
  const chromeGradId = `chrome-footer-grad-${uid}`;
  const bevelFilterId = `chrome-footer-bevel-${uid}`;
  const rimGradId = `chrome-footer-rim-${uid}`;

  const [lightPos, setLightPos] = useState({ x: 720, y: -120 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setLightPos({
      x: Math.round(nx * 1440),
      y: Math.round((ny - 0.5) * 260),
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative w-full select-none overflow-hidden pt-6"
      aria-label="RALPH & CO"
    >
      <svg
        viewBox="0 0 1440 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        role="img"
        aria-label="RALPH & CO"
      >
        <defs>
          <linearGradient id={chromeGradId} x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#3B425E" />
            <stop offset="12%" stopColor="#E2E8F0" />
            <stop offset="22%" stopColor="#818CF8" />
            <stop offset="34%" stopColor="#FFFFFF" />
            <stop offset="46%" stopColor="#334155" />
            <stop offset="56%" stopColor="#F8FAFC" />
            <stop offset="68%" stopColor="#F59E0B" />
            <stop offset="78%" stopColor="#E2E8F0" />
            <stop offset="90%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#CBD5E1" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-0.22 0; 0.22 0; -0.22 0"
              dur="12s"
              repeatCount="indefinite"
            />
          </linearGradient>

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#A5B4FC" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.8" />
          </linearGradient>

          <filter id={bevelFilterId} x="-5%" y="-15%" width="110%" height="135%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4.5" result="alphaBlur" />
            <feSpecularLighting
              in="alphaBlur"
              surfaceScale="7.5"
              specularConstant="1.35"
              specularExponent="28"
              lightingColor="#FFFFFF"
              result="specLight"
            >
              <fePointLight x={lightPos.x} y={lightPos.y} z="240" />
            </feSpecularLighting>
            <feComposite in="specLight" in2="SourceAlpha" operator="in" result="specClip" />
            <feComposite
              in="SourceGraphic"
              in2="specClip"
              operator="arithmetic"
              k1="0"
              k2="0.95"
              k3="0.8"
              k4="0"
              result="litChrome"
            />
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#02030A" floodOpacity="0.72" />
          </filter>
        </defs>

        <text
          x="720"
          y="196"
          textAnchor="middle"
          textLength="1416"
          lengthAdjust="spacingAndGlyphs"
          fill={`url(#${chromeGradId})`}
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.6"
          filter={`url(#${bevelFilterId})`}
          fontFamily="Manrope, sans-serif"
          fontWeight="800"
          fontSize="218"
          letterSpacing="-0.045em"
        >
          RALPH &amp; CO
        </text>
      </svg>
    </div>
  );
}
