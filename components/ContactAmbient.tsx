export function ContactAmbient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      data-ambient=""
    >
      <div
        data-loop="grid"
        className="absolute inset-0 animate-grid-breathe opacity-80 will-change-transform motion-reduce:animate-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0 48px, rgba(94,194,255,0.16) 48px 49px), repeating-linear-gradient(65deg, transparent 0 48px, rgba(116,72,255,0.18) 48px 49px)",
          maskImage:
            "radial-gradient(ellipse at 50% 42%, transparent 8%, #000 62%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 42%, transparent 8%, #000 62%, transparent 92%)",
        }}
      />
      <div
        data-loop="glow"
        className="absolute -left-[20%] -top-[24%] h-[46rem] w-[46rem] animate-drift opacity-80 will-change-transform motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(circle, rgba(116,72,255,0.38) 0%, rgba(116,72,255,0) 68%)",
        }}
      />
      <div
        data-loop="glow"
        className="absolute -bottom-[28%] -right-[16%] h-[40rem] w-[40rem] animate-drift-alt opacity-80 will-change-transform motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(circle, rgba(94,194,255,0.28) 0%, rgba(94,194,255,0) 68%)",
        }}
      />
    </div>
  );
}
