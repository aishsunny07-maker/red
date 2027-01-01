import {useState} from 'react';
import {BottleStyle, Concentration} from '../types';

interface BottleVisualProps {
  name: string;
  number: string;
  concentration: Concentration;
  image?: string;
  labelOverlay?: {
    topPercent: string;
    leftPercent: string;
    widthPercent: string;
    heightPercent: string;
  };
  bottleStyle: BottleStyle;
  className?: string;
  showLabelText?: boolean;
  priority?: boolean;
}

export function BottleVisual({
  name,
  number,
  concentration,
  image,
  labelOverlay,
  bottleStyle,
  className = '',
  showLabelText = true,
  priority = false,
}: BottleVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const shortConc =
    concentration === 'Extrait de Parfum' ? 'Extrait' : 'Eau de Parfum';

  if (image && !imgFailed) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F0EDE8] select-none ${className}`}
      >
        <img
          src={image}
          alt={`${name} — ${concentration} by Red Flag`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        {showLabelText && labelOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between text-center px-1.5 py-2 sm:py-2.5"
            style={{
              top: labelOverlay.topPercent,
              left: labelOverlay.leftPercent,
              width: labelOverlay.widthPercent,
              height: labelOverlay.heightPercent,
            }}
          >
            <span className="font-editorial text-[8px] sm:text-[9px] tracking-[0.22em] text-[#1A1A1A]/85 leading-none uppercase">
              Red Flag
            </span>
            <div className="flex flex-col items-center gap-0.5">
              <span
                className="font-editorial text-[10px] sm:text-[12px] font-semibold leading-[1.05] text-[#1A1A1A] tracking-[-0.01em]"
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {name}
              </span>
              <span
                className="block h-px w-4 my-0.5"
                style={{backgroundColor: bottleStyle.labelAccent}}
              />
              <span className="text-[5.5px] sm:text-[6.5px] tracking-[0.14em] text-[#6E6A65] uppercase leading-none">
                No. {number} · {shortConc}
              </span>
            </div>
            <span className="text-[5px] sm:text-[6px] tracking-[0.16em] text-[#6E6A65]/90 uppercase leading-none">
              Paris
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <StyledBottleSVG
      name={name}
      number={number}
      concentration={shortConc}
      bottleStyle={bottleStyle}
      className={className}
    />
  );
}

interface StyledBottleSVGProps {
  name: string;
  number: string;
  concentration: string;
  bottleStyle: BottleStyle;
  className?: string;
}

function StyledBottleSVG({
  name,
  number,
  concentration,
  bottleStyle,
  className = '',
}: StyledBottleSVGProps) {
  const safeId = `${number}-${name.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  const isCylindrical = bottleStyle.silhouette === 'cylindrical';
  const isFaceted = bottleStyle.silhouette === 'faceted';
  const isApothecary = bottleStyle.silhouette === 'apothecary';

  // Cap styling variations
  const capHighlight =
    bottleStyle.capFinish === 'crimson'
      ? '#B43840'
      : bottleStyle.capFinish === 'bronze'
        ? '#8D7968'
        : bottleStyle.capFinish === 'slate'
          ? '#65605B'
          : '#3D3A37';

  const capShadow =
    bottleStyle.capFinish === 'crimson'
      ? '#560F13'
      : bottleStyle.capFinish === 'bronze'
        ? '#332A22'
        : bottleStyle.capFinish === 'slate'
          ? '#1E1D1C'
          : '#0D0D0D';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #F5F2ED 0%, #ECE7E0 62%, #E2DBD1 100%)',
      }}
      role="img"
      aria-label={`${name} — ${concentration} by Red Flag`}
    >
      {/* Subtle studio stone plinth shadow line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[22%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(226,221,215,0.65) 0%, rgba(214,207,197,0.85) 100%)',
          borderTop: '1px solid rgba(255,255,255,0.55)',
        }}
      />

      <svg
        viewBox="0 0 300 400"
        className="relative w-[78%] h-[78%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`liq-${safeId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bottleStyle.liquidTop} stopOpacity="0.92" />
            <stop offset="100%" stopColor={bottleStyle.liquidBottom} stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id={`cap-${safeId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={capShadow} />
            <stop offset="32%" stopColor={bottleStyle.capColor} />
            <stop offset="68%" stopColor={capHighlight} />
            <stop offset="100%" stopColor={capShadow} />
          </linearGradient>
          <linearGradient id={`glassL-${safeId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.38" />
          </linearGradient>
          <radialGradient id={`shadow-${safeId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1A1A1A" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#1A1A1A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow & oblique studio shadow */}
        <ellipse cx="164" cy="340" rx="84" ry="11" fill={`url(#shadow-${safeId})`} />
        <ellipse cx="150" cy="336" rx="66" ry="7" fill="#1A1A1A" fillOpacity="0.14" />

        {/* Bottle Silhouette */}
        {isCylindrical ? (
          <g>
            {/* Cap */}
            <rect x="115" y="64" width="70" height="62" rx="3" fill={`url(#cap-${safeId})`} />
            <rect x="115" y="64" width="70" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.14" />
            {/* Neck collar */}
            <rect x="128" y="126" width="44" height="10" fill="#2A2724" />
            {/* Outer glass body */}
            <rect
              x="92"
              y="136"
              width="116"
              height="200"
              rx="14"
              fill={bottleStyle.glassTint}
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            {/* Liquid inside */}
            <rect
              x="99"
              y="150"
              width="102"
              height="168"
              rx="9"
              fill={`url(#liq-${safeId})`}
            />
            {/* Meniscus highlight */}
            <ellipse cx="150" cy="150" rx="51" ry="3.5" fill="#FFFFFF" fillOpacity="0.25" />
            {/* Dip tube */}
            <path d="M150 136 L148 317" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
            {/* Heavy crystal base */}
            <rect
              x="93"
              y="314"
              width="114"
              height="21"
              rx="9"
              fill="#FFFFFF"
              fillOpacity="0.34"
            />
            {/* Vertical refraction shimmer */}
            <rect x="92" y="136" width="116" height="200" rx="14" fill={`url(#glassL-${safeId})`} />
            <rect x="106" y="146" width="6" height="175" rx="3" fill="#FFFFFF" fillOpacity="0.32" />
          </g>
        ) : isFaceted ? (
          <g>
            {/* Architectural wide cap */}
            <rect x="108" y="58" width="84" height="66" rx="2" fill={`url(#cap-${safeId})`} />
            <rect x="108" y="58" width="84" height="2.5" fill="#FFFFFF" fillOpacity="0.16" />
            {/* Neck */}
            <rect x="128" y="124" width="44" height="11" fill="#1C1A19" />
            {/* Outer faceted body */}
            <polygon
              points="100,135 200,135 218,156 218,314 198,336 102,336 82,314 82,156"
              fill={bottleStyle.glassTint}
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            {/* Liquid inside */}
            <polygon
              points="106,152 194,152 208,168 208,304 192,319 108,319 92,304 92,168"
              fill={`url(#liq-${safeId})`}
            />
            {/* Facet edge planes */}
            <polygon
              points="100,135 116,152 116,319 102,336 82,314 82,156"
              fill="#FFFFFF"
              fillOpacity="0.16"
            />
            <polygon
              points="200,135 218,156 218,314 198,336 184,319 184,152"
              fill="#1A1A1A"
              fillOpacity="0.12"
            />
            {/* Vertical sheen */}
            <rect x="108" y="150" width="5" height="165" fill="#FFFFFF" fillOpacity="0.28" />
            {/* Heavy crystal base */}
            <polygon
              points="96,316 204,316 198,335 102,335"
              fill="#FFFFFF"
              fillOpacity="0.3"
            />
          </g>
        ) : isApothecary ? (
          <g>
            {/* Tall obsidian cap */}
            <rect x="122" y="54" width="56" height="62" rx="3" fill={`url(#cap-${safeId})`} />
            <rect x="122" y="54" width="56" height="2.5" fill="#FFFFFF" fillOpacity="0.15" />
            {/* Collar */}
            <rect x="132" y="116" width="36" height="12" fill="#211F1D" />
            {/* Rounded shoulder body */}
            <path
              d="M128 128 H172 C194 128 210 144 210 166 V324 C210 331 204 336 197 336 H103 C96 336 90 331 90 324 V166 C90 144 106 128 128 128 Z"
              fill={bottleStyle.glassTint}
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            {/* Liquid inside */}
            <path
              d="M126 144 H174 C190 144 202 155 202 171 V310 C202 315 198 318 193 318 H107 C102 318 98 315 98 310 V171 C98 155 110 144 126 144 Z"
              fill={`url(#liq-${safeId})`}
            />
            {/* Dip tube */}
            <path d="M150 128 L154 316" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1.2" />
            {/* Glass refraction */}
            <path
              d="M128 128 H172 C194 128 210 144 210 166 V324 C210 331 204 336 197 336 H103 C96 336 90 331 90 324 V166 C90 144 106 128 128 128 Z"
              fill={`url(#glassL-${safeId})`}
            />
            <rect x="106" y="160" width="6" height="150" rx="3" fill="#FFFFFF" fillOpacity="0.25" />
          </g>
        ) : (
          <g>
            {/* Heavy rectangular sculptural bottle */}
            <rect x="118" y="64" width="64" height="60" rx="2" fill={`url(#cap-${safeId})`} />
            <rect x="118" y="64" width="64" height="2.5" fill="#FFFFFF" fillOpacity="0.16" />
            <rect x="130" y="124" width="40" height="11" fill="#23201E" />
            <rect
              x="82"
              y="135"
              width="136"
              height="201"
              rx="6"
              fill={bottleStyle.glassTint}
              stroke="#FFFFFF"
              strokeOpacity="0.72"
              strokeWidth="1.5"
            />
            <rect
              x="92"
              y="150"
              width="116"
              height="168"
              rx="3"
              fill={`url(#liq-${safeId})`}
            />
            <path d="M150 135 L150 317" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1.2" />
            <rect
              x="88"
              y="316"
              width="124"
              height="18"
              rx="2"
              fill="#FFFFFF"
              fillOpacity="0.32"
            />
            <rect x="82" y="135" width="136" height="201" rx="6" fill={`url(#glassL-${safeId})`} />
            <rect x="98" y="148" width="5" height="172" fill="#FFFFFF" fillOpacity="0.32" />
            <rect x="197" y="148" width="3" height="172" fill="#FFFFFF" fillOpacity="0.22" />
          </g>
        )}

        {/* Textured Cotton Paper Label */}
        <g>
          <rect
            x="109"
            y="188"
            width="82"
            height="92"
            rx="1"
            fill="#F6F3EE"
            stroke="#E2DDD7"
            strokeWidth="0.75"
          />
          <rect
            x="113"
            y="192"
            width="74"
            height="84"
            fill="none"
            stroke="#1A1A1A"
            strokeOpacity="0.1"
            strokeWidth="0.6"
          />
          <text
            x="150"
            y="209"
            textAnchor="middle"
            fill="#1A1A1A"
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '8px',
              letterSpacing: '0.24em',
              fontWeight: 600,
            }}
          >
            RED FLAG
          </text>
          <line x1="138" y1="216" x2="162" y2="216" stroke={bottleStyle.labelAccent} strokeWidth="0.9" />
          <text
            x="150"
            y="238"
            textAnchor="middle"
            fill="#1A1A1A"
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: name.length > 12 ? '11.5px' : '13px',
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            {name}
          </text>
          <text
            x="150"
            y="251"
            textAnchor="middle"
            fill="#6E6A65"
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontSize: '5.8px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            NO. {number} · {concentration.toUpperCase()}
          </text>
          <text
            x="150"
            y="269"
            textAnchor="middle"
            fill="#6E6A65"
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontSize: '5px',
              letterSpacing: '0.2em',
            }}
          >
            PARIS
          </text>
        </g>
      </svg>
    </div>
  );
}
