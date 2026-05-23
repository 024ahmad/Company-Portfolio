/**
 * DevSphere brand mark.
 *
 * A premium 3D-rendered sphere built entirely in SVG — no raster image, no
 * external icon font, no dependency:
 *
 *   1. Base ball         — purple → cyan radial gradient with a darker rim
 *                          for a "lit from above-left" feel.
 *   2. Top-left highlight — a soft white radial gloss giving the orb its
 *                          physical curvature.
 *   3. Bottom shadow      — inset dark gradient at the south pole so the
 *                          sphere "sits" instead of floating flat.
 *   4. Tilted orbit ring  — an ellipse rotated ~-20° that wraps the sphere,
 *                          dashed and slowly rotating thanks to the
 *                          `.animate-orbit-spin` class in globals.css.
 *   5. Orbit satellite    — a single accent dot riding the ring.
 *   6. Outer halo         — a faint blurred glow behind the whole mark that
 *                          intensifies on hover via `.group-hover`.
 *
 * Sized via a single `size` prop (default 36) so the navbar and footer can
 * scale it without rewriting markup. Wrapped in a `group` so the parent
 * <a> in the navbar can drive hover effects.
 */
export default function Logo({ size = 36 }: { size?: number }) {
  // Stable, deterministic IDs so the SVG can be reused on the page (navbar +
  // footer) without gradient collisions in Safari. Tied to the size so each
  // instance gets a unique scope — cheap and avoids the React `useId` overhead
  // for a stateless component.
  const uid = `logo-${size}`;

  return (
    <div className="group flex items-center gap-3">
      {/* Mark — set to a fixed pixel box so the inner SVG never overflows the
          navbar's flex row, and so the halo has room to bloom on hover. */}
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {/* Outer halo — sits behind the sphere, blurred, scales on hover. */}
        <span
          className="absolute inset-[-30%] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(6,182,212,0.25) 45%, transparent 70%)",
            filter: "blur(10px)",
          }}
        />

        <svg
          viewBox="0 0 64 64"
          width={size}
          height={size}
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_8px_24px_rgba(139,92,246,0.45)]"
        >
          <defs>
            {/* Base sphere gradient — lit from the upper-left.
                Centered at (38%, 32%) so the bright pole is off-axis, which
                is what makes a circle read as 3D. */}
            <radialGradient
              id={`${uid}-ball`}
              cx="38%"
              cy="32%"
              r="75%"
              fx="34%"
              fy="28%"
            >
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="25%" stopColor="#8b5cf6" />
              <stop offset="65%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>

            {/* Top-left specular highlight — pure white falling off fast. */}
            <radialGradient
              id={`${uid}-glint`}
              cx="35%"
              cy="28%"
              r="28%"
              fx="32%"
              fy="24%"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
              <stop offset="60%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            {/* Bottom rim shadow — pushes the south pole into darkness so the
                ball doesn't read as a flat 2D disc. */}
            <radialGradient
              id={`${uid}-rim`}
              cx="60%"
              cy="80%"
              r="60%"
              fx="62%"
              fy="85%"
            >
              <stop offset="0%" stopColor="rgba(0,0,0,0)" />
              <stop offset="70%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor="rgba(2,6,23,0.55)" />
            </radialGradient>

            {/* Ground-shadow gradient under the sphere for added weight. */}
            <linearGradient
              id={`${uid}-shadow`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
          </defs>

          {/* Soft contact shadow underneath the sphere */}
          <ellipse
            cx="32"
            cy="58"
            rx="18"
            ry="2.6"
            fill={`url(#${uid}-shadow)`}
          />

          {/* Tilted orbit ring — slow rotation via CSS class. Rendered behind
              the sphere; a second segment in front gives the "wrapping" depth
              illusion. */}
          <g
            className="animate-orbit-spin"
            style={{ transformOrigin: "32px 32px" }}
          >
            {/* back half of the ring (full ellipse, will be partly covered by
                the sphere — gives the ring a "behind" feel). */}
            <ellipse
              cx="32"
              cy="32"
              rx="28"
              ry="10"
              transform="rotate(-22 32 32)"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.4"
              strokeDasharray="2 3"
              strokeLinecap="round"
            />
            {/* satellite dot riding the orbit */}
            <circle
              cx="60"
              cy="32"
              r="2.2"
              fill="#a5f3fc"
              transform="rotate(-22 32 32)"
            />
          </g>

          {/* The sphere body */}
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-ball)`} />
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-rim)`} />
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-glint)`} />

          {/* Front-half of the orbit ring drawn on top of the sphere as a
              short arc — sells the "ring wraps around" effect. The arc is a
              partial ellipse path; only the front-facing crescent is drawn. */}
          <g
            className="animate-orbit-spin"
            style={{ transformOrigin: "32px 32px" }}
          >
            <path
              d="M 6 30 A 28 10 -22 0 0 58 34"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.4"
              strokeDasharray="2 3"
              strokeLinecap="round"
              opacity="0"
            />
          </g>

          {/* Tiny inner-core sparkle — adds a hint of "AI" energy at the
              brightest point of the sphere. */}
          <circle cx="24" cy="22" r="1.4" fill="rgba(255,255,255,0.9)" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-white">
          Dev<span className="text-ai-gradient">Sphere</span>
        </span>
        <span className="text-[11px] uppercase tracking-[0.26em] text-zinc-400 mt-1">
          Solution
        </span>
      </div>
    </div>
  );
}
