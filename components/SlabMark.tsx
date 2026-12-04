const CYAN =
  "M360.11,693.31l-169.89-98.09c-17.54-10.13-28.35-28.84-28.35-49.1v-196.17c0-43.64,47.25-70.92,85.04-49.1l169.89,98.09c17.54,10.13,28.35,28.84,28.35,49.1v196.17c0,43.64-47.25,70.92-85.04,49.1Z";
const WHITE =
  "M445.1,644.76l-169.89-98.09c-17.54-10.13-28.35-28.84-28.35-49.1v-196.17c0-43.64,47.25-70.92,85.04-49.1l169.89,98.09c17.54,10.13,28.35,28.84,28.35,49.1v196.17c0,43.64-47.25,70.92-85.04,49.1Z";
const PURPLE =
  "M530.08,595.18l-169.89-98.09c-17.54-10.13-28.35-28.84-28.35-49.1v-196.17c0-43.64,47.25-70.92,85.04-49.1l169.89,98.09c17.54,10.13,28.35,28.84,28.35,49.1v196.17c0,43.64-47.25,70.92-85.04,49.1Z";

const slabMotion = "animate-slab motion-reduce:animate-none";

export function SlabMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="146 188 485 521"
      className={className}
      aria-hidden="true"
      focusable="false"
      data-loop="slab"
    >
      <g className={`${slabMotion} [animation-delay:-3.6s]`}>
        <path fill="#5EC2FF" d={CYAN} />
      </g>
      <g className={`${slabMotion} [animation-delay:-1.8s]`}>
        <path fill="#FFFFFF" d={WHITE} />
      </g>
      <g className={slabMotion}>
        <path fill="#7448FF" d={PURPLE} />
      </g>
    </svg>
  );
}
