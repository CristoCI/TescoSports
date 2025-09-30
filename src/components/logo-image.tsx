export function LogoImage() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-primary group-hover/logo:animate-pulse"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
      
      {/* Three rotated blocks to form a cube-like shape */}
      <g transform="translate(50, 50)">
        {/* Top-left block */}
        <g transform="rotate(0) translate(-25, -45) rotate(-30)">
          <path d="M0,0 L50,0 L50,20 L25,30 L0,20 Z" fill="hsl(var(--primary))" />
          <path d="M25,30 L50,20 L50,40 L25,50 Z" fill="hsl(var(--accent))" />
        </g>
        
        {/* Right block */}
        <g transform="rotate(120) translate(-25, -45) rotate(-30)">
          <path d="M0,0 L50,0 L50,20 L25,30 L0,20 Z" fill="hsl(var(--primary))" />
          <path d="M25,30 L50,20 L50,40 L25,50 Z" fill="hsl(var(--accent))" />
        </g>
        
        {/* Bottom-left block */}
        <g transform="rotate(240) translate(-25, -45) rotate(-30)">
          <path d="M0,0 L50,0 L50,20 L25,30 L0,20 Z" fill="hsl(var(--primary))" />
          <path d="M25,30 L50,20 L50,40 L25,50 Z" fill="hsl(var(--accent))" />
        </g>
      </g>
    </svg>
  );
}
