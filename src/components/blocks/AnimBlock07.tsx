import { TextEffect } from '@/components/ui/text-effect';
import { useState, useEffect } from 'react';

export default function AnimBlock01() {
  const [trigger, setTrigger] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setTrigger((p) => !p), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-16 bg-black p-12 text-white'>
      <TextEffect per='char' preset='blur' className='text-4xl font-bold tracking-tight'>
        Animate your ideas
      </TextEffect>

      <TextEffect per='word' preset='slide' as='h2' className='text-2xl font-medium'>
        with motion-primitives
      </TextEffect>

      <TextEffect
        per='char'
        variants={{
          container: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
            exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
          },
          item: {
            hidden: { opacity: 0, filter: 'blur(10px) brightness(0%)', y: 0 },
            visible: { opacity: 1, y: 0, filter: 'blur(0px) brightness(100%)', transition: { duration: 0.35 } },
            exit: { opacity: 0, y: -20, filter: 'blur(10px) brightness(0%)', transition: { duration: 0.35 } },
          },
        }}
        trigger={trigger}
        className='inline-flex text-lg text-gray-300'
      >
        Beautiful text animations, cycling endlessly
      </TextEffect>
    </div>
  );
}
