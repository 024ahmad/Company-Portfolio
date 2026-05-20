export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="relative grid place-items-center rounded-xl"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
          boxShadow: "0 8px 24px -8px rgba(139, 92, 246, 0.6)",
        }}
      >
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="3" fill="white" />
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="white"
            strokeWidth="1.5"
            strokeDasharray="2 3"
            opacity="0.8"
          />
          <circle cx="12" cy="4" r="1.5" fill="white" />
          <circle cx="20" cy="12" r="1.5" fill="white" />
          <circle cx="12" cy="20" r="1.5" fill="white" />
          <circle cx="4" cy="12" r="1.5" fill="white" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-white">
          Dev<span className="gradient-text-static">Sphere</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          Solution
        </span>
      </div>
    </div>
  );
}
