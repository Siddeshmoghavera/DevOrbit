import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Wait a bit before hiding
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5; // Random increment
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center"
    >
      <div className="text-4xl font-display font-bold text-white mb-8 flex items-center gap-2">
        <span className="text-brand-500">&lt;</span>
        DevOrbit
        <span className="text-brand-500">/&gt;</span>
      </div>
      
      <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden relative">
        <motion.div
          className="absolute top-0 left-0 h-full bg-brand-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>
      
      <div className="mt-4 text-brand-500 font-mono text-sm">
        {Math.min(progress, 100)}%
      </div>
    </motion.div>
  );
}
