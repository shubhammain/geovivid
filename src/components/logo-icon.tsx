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
        <path
          d="M20 40C9.33333 34.8333 1.33333 24.6667 0 10C5.16667 11.6667 8.6 10.1 10.3 5.3L15.5 18.2C16.5 20.8 18.2 22.1333 20.6 22.2L29.5 22.5C25.5 27.8333 22.8333 30.6667 22 31L20 40Z"
          fill="url(#paint0_linear_logo)"
        />
        <path
          d="M20 0C30.6667 5.16667 38.6667 15.3333 40 30C34.8333 28.3333 31.4 29.9 29.7 34.7L24.5 21.8C23.5 19.2 21.8 17.8667 19.4 17.8L10.5 17.5C14.5 12.1667 17.1667 9.33333 18 9L20 0Z"
          fill="url(#paint1_linear_logo)"
        />
        <text
          fill="hsl(var(--foreground))"
          xmlSpace="preserve"
          style={{ whiteSpace: "pre" }}
          fontFamily="Space Grotesk"
          fontSize="22"
          fontWeight="bold"
          letterSpacing="0.05em"
        >
          <tspan x="48" y="27.5">
            GeoVivid
          </tspan>
        </text>
        <defs>
          <linearGradient
            id="paint0_linear_logo"
            x1="14.75"
            y1="0"
            x2="14.75"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#1E40AF" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_logo"
            x1="25.25"
            y1="0"
            x2="25.25"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#34D399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
