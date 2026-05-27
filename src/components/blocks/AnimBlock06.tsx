import {
  useScroll,
  useTransform,
  motion,
} from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.getBoundingClientRect().height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 10%', 'end 50%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-white dark:bg-neutral-950 font-sans md:px-10"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
        <h2 className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          Changelog from my journey
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
          I&apos;ve been building for the past 2 years. Here&apos;s a timeline
          of my journey.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{ height: height + 'px' }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

const IMG_CLS =
  'rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]';

const TIMELINE_DATA: TimelineEntry[] = [
  {
    title: '2024',
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Built and launched a design system and component library from scratch.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=500&fit=crop" alt="coding setup" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=500&fit=crop" alt="development" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop" alt="laptop code" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=500&fit=crop" alt="code screen" className={IMG_CLS} />
        </div>
      </div>
    ),
  },
  {
    title: 'Early 2023',
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Started experimenting with animation-heavy interfaces and scroll-driven
          experiences.
        </p>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          Explored bento grids, hero sections, and interactive card layouts that
          later became the foundation of the design system.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=500&fit=crop" alt="design work" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=500&h=500&fit=crop" alt="ui design" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop" alt="workspace" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=500&fit=crop" alt="meeting" className={IMG_CLS} />
        </div>
      </div>
    ),
  },
  {
    title: 'Changelog',
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
          Shipped 5 new components this week
        </p>
        <div className="mb-8">
          {[
            'Card grid component',
            'Scroll-animated hero',
            'Text reveal effect',
            'Zoom parallax section',
            'Gradient text on scroll',
          ].map((item) => (
            <div
              key={item}
              className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm"
            >
              ✅ {item}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&h=500&fit=crop" alt="dashboard" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=500&fit=crop" alt="work session" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=500&fit=crop" alt="team work" className={IMG_CLS} />
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=500&fit=crop" alt="analytics" className={IMG_CLS} />
        </div>
      </div>
    ),
  },
];

export default function AnimBlock01() {
  return (
    <div className="min-h-screen w-full">
      <Timeline data={TIMELINE_DATA} />
    </div>
  );
}
