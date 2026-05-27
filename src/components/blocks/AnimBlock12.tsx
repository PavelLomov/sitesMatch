import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Cpu, BarChart2, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Zap,      title: 'Fast',      description: 'Optimized for speed from the ground up with zero-latency edge delivery.' },
  { icon: Shield,   title: 'Secure',    description: 'End-to-end encryption and zero-trust architecture on every request.' },
  { icon: Globe,    title: 'Global',    description: 'Deployed across 50+ edge locations for sub-10ms response times.' },
  { icon: Cpu,      title: 'Powerful',  description: 'Built on modern, battle-tested infrastructure that never sleeps.' },
  { icon: BarChart2,title: 'Analytics', description: 'Real-time insights and granular metrics into every interaction.' },
  { icon: Layers,   title: 'Scalable',  description: 'Grows seamlessly from your first user to your first million.' },
];

const CONTAINER_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function SpotlightCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setSpotlight({ x: e.clientX - left, y: e.clientY - top, visible: true });
  };

  return (
    <motion.div
      ref={cardRef}
      variants={CARD_VARIANTS}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, visible: false }))}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-6"
    >
      {/* cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(139,92,246,0.13), transparent 60%)`,
        }}
      />

      {/* subtle top-edge glow that appears on hover */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)',
        }}
      />

      <div className="relative z-10">
        <div className="mb-4 inline-flex rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
          <Icon className="h-5 w-5 text-violet-400" />
        </div>
        <h3 className="mb-2 text-base font-semibold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-neutral-400">{description}</p>
      </div>
    </motion.div>
  );
}

export default function AnimBlock01() {
  return (
    <div className="min-h-screen w-full bg-neutral-950 px-6 py-24">
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-violet-400">
            Features
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Everything you need
          </h2>
          <p className="mt-4 text-neutral-400 md:text-lg">
            A complete toolkit built for modern teams who move fast.
          </p>
        </motion.div>

        <motion.div
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <SpotlightCard key={f.title} {...f} />
          ))}
        </motion.div>

      </div>
    </div>
  );
}
