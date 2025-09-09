import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <svg
        width="140"
        height="40"
        viewBox="0 0 140 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        <g id="logo-group">
          <path
            d="M26.4,22.2c-2.4,0-4.6-1-6.2-2.8l-0.4-0.4c-1-1.2-1.5-2.6-1.5-4.2c0-1.6,0.6-3.1,1.5-4.2l0.4-0.4c1.6-1.8,3.8-2.8,6.2-2.8c1.6,0,3.1,0.4,4.4,1.2"
            stroke="#2E4053"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: 'hsl(var(--primary))' }}
          />
          <path
            d="M13.2,17.8h10"
            stroke="#AEB6BF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: 'hsl(var(--foreground))' }}
          />
          <path
            d="M31.2,7.6c1.4-0.8,3-1.2,4.4-1.2c2.4,0,4.6,1,6.2,2.8l0.4,0.4c1,1.2,1.5,2.6,1.5,4.2c0,1.6-0.6,3.1-1.5,4.2l-0.4,0.4c-1.6,1.8-3.8,2.8-6.2,2.8c-1.6,0-3.1-0.4-4.4-1.2"
            stroke="#2E4053"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: 'hsl(var(--primary))' }}
          />
          <text
            fill="hsl(var(--foreground))"
            xmlSpace="preserve"
            style={{ whiteSpace: 'pre' }}
            fontFamily="Space Grotesk"
            fontSize="22"
            fontWeight="bold"
            letterSpacing="0.05em"
          >
            <tspan x="50" y="27.5">
              VIVID
            </tspan>
          </text>
        </g>
      </svg>
    </div>
  );
}
