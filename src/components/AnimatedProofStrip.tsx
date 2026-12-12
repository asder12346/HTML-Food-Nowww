import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface StatConfig {
  endValue: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  accentColor: string;
}

const ANIMATED_STATS: StatConfig[] = [
  {
    endValue: 5,
    label: 'Christmas Hamper Options',
    accentColor: '#E11D1D',
  },
  {
    endValue: 36,
    prefix: 'All ',
    suffix: ' States',
    label: 'Nationwide Gift Dispatch',
    accentColor: '#FFC700',
  },
  {
    endValue: 32,
    label: 'Items in Flagship Option A',
    accentColor: '#16A34A',
  },
  {
    endValue: 4.9,
    decimals: 1,
    suffix: ' / 5',
    label: 'Rating · Verified Guests',
    accentColor: '#E11D1D',
  },
];

function CountUpValue({
  endValue,
  decimals = 0,
  prefix = '',
  suffix = '',
  active,
}: Omit<StatConfig, 'label' | 'accentColor'> & { active: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(endValue);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for crisp landing
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(endValue * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(endValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, endValue]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toString();

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function AnimatedProofStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white border border-[#EFEAE0] rounded-2xl p-5 sm:p-7 shadow-[0_12px_32px_-16px_rgba(24,24,27,0.09)]"
    >
      {ANIMATED_STATS.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 14, scale: 0.96 }
          }
          whileHover={{ y: -3, scale: 1.02 }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 22,
            delay: idx * 0.08,
          }}
          className="group rounded-xl p-2.5 -m-1.5 hover:bg-[#FFFDF9] transition-colors space-y-1.5"
        >
          <div className="flex items-center gap-2">
            <motion.span
              aria-hidden="true"
              animate={
                isInView
                  ? { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
                  : undefined
              }
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: idx * 0.4,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: stat.accentColor }}
              className="w-2 h-2 rounded-full shrink-0"
            />
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
              <CountUpValue
                endValue={stat.endValue}
                decimals={stat.decimals}
                prefix={stat.prefix}
                suffix={stat.suffix}
                active={isInView}
              />
            </div>
          </div>
          <div className="text-xs sm:text-sm text-[#52525B] pl-4">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
