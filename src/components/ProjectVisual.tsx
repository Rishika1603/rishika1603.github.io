import type { Project } from '../data/projects';

const gradients: Record<Project['visual'], string> = {
  chef: 'radial-gradient(120% 120% at 15% 100%, #3a2c1c 0%, #1a1720 46%, #0b0c12 100%), radial-gradient(60% 60% at 82% 12%, rgba(217,168,91,0.24), transparent 62%)',
  fashion: 'radial-gradient(120% 120% at 82% 8%, #3a2b63 0%, #1b1730 44%, #0b0c14 100%), radial-gradient(60% 60% at 12% 88%, rgba(149,117,255,0.22), transparent 60%)',
  compluse: 'radial-gradient(120% 120% at 78% 100%, #2a2a63 0%, #171a30 46%, #0a0b12 100%), radial-gradient(55% 55% at 16% 8%, rgba(149,117,255,0.22), transparent 60%)',
  nism: 'radial-gradient(120% 120% at 18% 0%, #38301f 0%, #1a1a20 48%, #0a0b11 100%), radial-gradient(55% 55% at 84% 86%, rgba(217,168,91,0.2), transparent 60%)',
};

function ChefArt() {
  return (
    <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <rect
            x={24 + i * 50}
            y={66}
            width={40}
            height={118}
            rx={2}
            fill="rgba(243,241,245,0.03)"
            stroke="rgba(243,241,245,0.12)"
          />
          <line x1={33 + i * 50} y1={82} x2={55 + i * 50} y2={82} stroke="rgba(243,241,245,0.28)" />
          <line x1={33 + i * 50} y1={96} x2={49 + i * 50} y2={96} stroke="rgba(243,241,245,0.16)" />
          <line x1={33 + i * 50} y1={110} x2={52 + i * 50} y2={110} stroke="rgba(243,241,245,0.16)" />
          {i % 2 === 0 && <circle cx={44 + i * 50} cy={158} r={4} fill="#D9A85B" opacity={0.7} />}
        </g>
      ))}
      <path
        d="M26 206 C120 206 178 214 258 196 S352 158 382 120"
        fill="none"
        stroke="rgba(149,117,255,0.45)"
        strokeDasharray="2 6"
      />
      <circle cx="382" cy="120" r="4" fill="#9575FF" />
    </svg>
  );
}

function FashionArt({ image }: { image?: string }) {
  return (
    <>
      {image && (
        <img
          src={image}
          alt="Fashion AI Gallery interface"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
      )}
      <div className="absolute inset-0 bg-void/60 mix-blend-multiply" />
      <div className="absolute inset-0 bg-iris/[0.2] mix-blend-color" />
      <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="300" cy="86" r="54" fill="none" stroke="rgba(243,241,245,0.22)" strokeDasharray="2 6" />
        <circle cx="300" cy="86" r="30" fill="none" stroke="rgba(149,117,255,0.5)" />
        <circle cx="300" cy="86" r="4" fill="#D9A85B" />
        <path d="M246 86 L210 120 L150 140" fill="none" stroke="rgba(243,241,245,0.25)" strokeDasharray="2 5" />
        <circle cx="210" cy="120" r="2.5" fill="#9575FF" />
        <circle cx="150" cy="140" r="2.5" fill="rgba(243,241,245,0.5)" />
        <text x="24" y="216" fill="rgba(243,241,245,0.5)" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="3">
          CLIP / VECTOR SEARCH
        </text>
      </svg>
    </>
  );
}

function CompluseArt() {
  const cells = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect x="40" y="46" width="214" height="150" rx="2" fill="rgba(243,241,245,0.03)" stroke="rgba(243,241,245,0.14)" />
      {cells.map((_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const active = [3, 8, 14, 19, 22].includes(i);
        return (
          <rect
            key={i}
            x={56 + col * 33}
            y={64 + row * 32}
            width={20}
            height={20}
            rx={1}
            fill={active ? (i === 14 ? 'rgba(217,168,91,0.55)' : 'rgba(149,117,255,0.4)') : 'rgba(243,241,245,0.05)'}
            stroke="rgba(243,241,245,0.1)"
          />
        );
      })}
      <line x1="300" y1="50" x2="300" y2="196" stroke="rgba(243,241,245,0.18)" />
      {[70, 104, 138, 172].map((y, i) => (
        <g key={y}>
          <circle cx="300" cy={y} r={4} fill={i < 2 ? '#9575FF' : 'rgba(243,241,245,0.3)'} />
          <line x1="312" y1={y} x2={356 - i * 8} y2={y} stroke="rgba(243,241,245,0.18)" />
        </g>
      ))}
      <circle cx="348" cy="52" r="5" fill="#D9A85B" className="animate-pulse-soft" />
      <text x="24" y="216" fill="rgba(243,241,245,0.5)" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="3">
        DEADLINES / ESCALATION
      </text>
    </svg>
  );
}

function NismArt() {
  return (
    <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect x="56" y="38" width="150" height="168" rx="2" fill="rgba(243,241,245,0.04)" stroke="rgba(243,241,245,0.16)" />
      {[62, 78, 94, 110, 126, 142].map((y, i) => (
        <line
          key={y}
          x1="72"
          y1={y}
          x2={188 - (i % 3) * 24}
          y2={y}
          stroke="rgba(243,241,245,0.18)"
        />
      ))}
      <rect x="56" y="150" width="150" height="10" fill="rgba(217,168,91,0.35)" className="animate-pulse-soft" />
      <path d="M206 122 L262 122" stroke="rgba(149,117,255,0.5)" strokeDasharray="2 5" />
      <circle cx="262" cy="122" r="3" fill="#9575FF" />
      <g>
        <ellipse cx="314" cy="96" rx="34" ry="10" fill="rgba(243,241,245,0.06)" stroke="rgba(243,241,245,0.18)" />
        <path d="M280 96 L280 150 A34 10 0 0 0 348 150 L348 96" fill="rgba(243,241,245,0.03)" stroke="rgba(243,241,245,0.18)" />
        <line x1="314" y1="106" x2="314" y2="150" stroke="rgba(217,168,91,0.4)" />
      </g>
      <text x="24" y="216" fill="rgba(243,241,245,0.5)" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="3">
        EXTRACT / VALIDATE
      </text>
    </svg>
  );
}

export default function ProjectVisual({
  project,
  className = '',
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={{ background: gradients[project.visual] }} />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,241,245,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,241,245,0.07) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
      />
      {project.visual === 'chef' && <ChefArt />}
      {project.visual === 'fashion' && <FashionArt image={project.image} />}
      {project.visual === 'compluse' && <CompluseArt />}
      {project.visual === 'nism' && <NismArt />}
      <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-void/10" />
    </div>
  );
}
