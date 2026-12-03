import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 120, 0], y: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-primary/20 dark:bg-primary/10 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -120, 0], y: [0, 80, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-accent/20 dark:bg-accent/10 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, 100, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[45%] right-[30%] w-[300px] h-[300px] rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-[100px]"
      />
    </div>
  );
}
